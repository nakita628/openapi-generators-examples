import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AdjustedSchema = type('boolean').describe(
  'Whether or not this response was adjusted for splits.',
)

export type Adjusted = typeof AdjustedSchema.infer

export const AskExchangeIdSchema = type('number.integer').describe(
  'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
)

export type AskExchangeId = typeof AskExchangeIdSchema.infer

export const AskPriceSchema = type('number').describe('The ask price.')

export type AskPrice = typeof AskPriceSchema.infer

export const AskSizeSchema = type('number.integer').describe(
  'The ask size. This represents the number of shares sellers are offering at the given ask price.',
)

export type AskSize = typeof AskSizeSchema.infer

export const BidExchangeIdSchema = type('number.integer').describe(
  'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
)

export type BidExchangeId = typeof BidExchangeIdSchema.infer

export const BidPriceSchema = type('number').describe('The bid price.')

export type BidPrice = typeof BidPriceSchema.infer

export const BidSizeSchema = type('number.integer').describe(
  'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
)

export type BidSize = typeof BidSizeSchema.infer

export const CloseSchema = type('number').describe(
  'The close price for the symbol in the given time period.',
)

export type Close = typeof CloseSchema.infer

export const CloseIndicesSchema = type('number').describe(
  'The close value for the symbol in the given time period.',
)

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
})

export type Company = typeof CompanySchema.infer

export const ConditionTypeMapSchema = type({
  'condition?': type('string').describe(
    'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
  ),
})

export type ConditionTypeMap = typeof ConditionTypeMapSchema.infer

export const ConditionsSchema = type(type('number.integer').describe('The condition code.'))
  .array()
  .describe(
    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
  )

export type Conditions = typeof ConditionsSchema.infer

export const ConditionsCryptoSchema = type(type('number.integer').describe('The condition code.'))
  .array()
  .describe(
    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  )

export type ConditionsCrypto = typeof ConditionsCryptoSchema.infer

export const CountSchema = type('number.integer').describe(
  'The total number of results for this request.',
)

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
).array()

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type CryptoTick = typeof CryptoTickSchema.infer

export const CryptoTradeExchangeSchema = type('number.integer').describe(
  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
)

export type CryptoTradeExchange = typeof CryptoTradeExchangeSchema.infer

export const DateSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).or(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)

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
).array()

export type Exchange = typeof ExchangeSchema.infer

export const ExchangeIdSchema = type('number.integer').describe(
  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
)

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
})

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
}).describe('Financials')

export type Financials = typeof FinancialsSchema.infer

export const FmvSchema = type('number').describe(
  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
)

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
})

export type ForexConversion = typeof ForexConversionSchema.infer

export const ForexExchangeIdSchema = type('number.integer').describe(
  'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
)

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
})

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
})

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
})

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
})

export type ForexPreviousClose = typeof ForexPreviousCloseSchema.infer

export const ForexSnapshotLastQuoteSchema = type({
  a: type('number').describe('The ask price.'),
  b: type('number').describe('The bid price.'),
  t: type('number.integer').describe('The millisecond accuracy timestamp of the quote.'),
  x: type('number.integer').describe('The exchange ID on which this quote happened.'),
})

export type ForexSnapshotLastQuote = typeof ForexSnapshotLastQuoteSchema.infer

export const ForexSnapshotPrevDaySchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
})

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
})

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
})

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
})

export type ForexTickerResults = typeof ForexTickerResultsSchema.infer

export const HighSchema = type('number').describe(
  'The highest price for the symbol in the given time period.',
)

export type High = typeof HighSchema.infer

export const HighIndicesSchema = type('number').describe(
  'The highest value for the symbol in the given time period.',
)

export type HighIndices = typeof HighIndicesSchema.infer

export const IndexAggsBaseSchema = type({
  queryCount: type('number.integer').describe(
    'The number of aggregates (minute or day) used to generate the response.',
  ),
  request_id: type('string').describe('A request id assigned by the server.'),
  resultsCount: type('number.integer').describe('The total number of results for this request.'),
  status: type('string').describe("The status of this request's response."),
})

export type IndexAggsBase = typeof IndexAggsBaseSchema.infer

export const IndicatorsSchema = type(type('number.integer').describe('The indicator code.\n'))
  .array()
  .describe(
    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
  )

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
})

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
})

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
})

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
})

export type IndicesTickerResults = typeof IndicesTickerResultsSchema.infer

export const LocalesSchema = type({
  'results?': type(
    type({
      'locale?': type('string').describe('An abbreviated country name.'),
      'name?': type('string').describe('The name of the country.'),
    }),
  ).array(),
})

export type Locales = typeof LocalesSchema.infer

export const LowSchema = type('number').describe(
  'The lowest price for the symbol in the given time period.',
)

export type Low = typeof LowSchema.infer

export const LowIndicesSchema = type('number').describe(
  'The lowest value for the symbol in the given time period.',
)

export type LowIndices = typeof LowIndicesSchema.infer

export const MapSchema = type({
  'key?': type({
    'name?': type('string').describe('The descriptive name of this results key'),
    'type?': type("'string' | 'int' | 'int64' | 'float64'").describe(
      'The data type of this results key',
    ),
  }).describe('A dynamic key from the results set'),
}).describe(
  'A mapping of the keys returned in the results to their descriptive name and data types.',
)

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
})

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
})

export type Markets = typeof MarketsSchema.infer

export const MsLatencySchema = type('number.integer').describe(
  'The milliseconds of latency for the query results.',
)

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
).array()

export type News = typeof NewsSchema.infer

export const NumberOfItemsSchema = type('number.integer').describe(
  'The number of transactions in the aggregate window.',
)

export type NumberOfItems = typeof NumberOfItemsSchema.infer

export const OTCSchema = type('boolean').describe(
  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
)

export type OTC = typeof OTCSchema.infer

export const OpenSchema = type('number').describe(
  'The open price for the symbol in the given time period.',
)

export type Open = typeof OpenSchema.infer

export const OpenIndicesSchema = type('number').describe(
  'The open value for the symbol in the given time period.',
)

export type OpenIndices = typeof OpenIndicesSchema.infer

export const PaginationHooksBaseSchema = type({
  'next_url?': type('string').describe(
    'If present, this value can be used to fetch the next page of data.',
  ),
})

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
})

export type PreviousCloseResults = typeof PreviousCloseResultsSchema.infer

export const PriceSchema = type('number').describe(
  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
)

export type Price = typeof PriceSchema.infer

export const QueryCountSchema = type('number.integer').describe(
  'The number of aggregates (minute or day) used to generate the response.',
)

export type QueryCount = typeof QueryCountSchema.infer

export const RatingSectionSchema = type({
  current: type('number').describe('Analyst Rating at current month'),
  month1: type('number').describe('Analyst Ratings at 1 month in the future'),
  month2: type('number').describe('Analyst Ratings at 2 month in the future'),
  month3: type('number').describe('Analyst Ratings at 3 month in the future'),
  'month4?': type('number').describe('Analyst Ratings at 4 month in the future'),
  'month5?': type('number').describe('Analyst Ratings at 5 month in the future'),
})

export type RatingSection = typeof RatingSectionSchema.infer

export const RequestIDSchema = type('string').describe('A request id assigned by the server.')

export type RequestID = typeof RequestIDSchema.infer

export const RequestIdBaseSchema = type({
  request_id: type('string').describe('A request id assigned by the server.'),
})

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

export type SequenceNumber = typeof SequenceNumberSchema.infer

export const SizeSchema = type('number').describe('The size of a trade (also known as volume).\n')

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
})

export type SnapshotMinOHLCV = typeof SnapshotMinOHLCVSchema.infer

export const SnapshotOHLCVSchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
})

export type SnapshotOHLCV = typeof SnapshotOHLCVSchema.infer

export const SnapshotOHLCVVWSchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
})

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
})

export type SnapshotOHLCVVWOtc = typeof SnapshotOHLCVVWOtcSchema.infer

export const StandardBaseSchema = type(
  type({ request_id: type('string').describe('A request id assigned by the server.') }),
).and(
  type({
    'count?': type('number.integer').describe('The total number of results for this request.'),
    status: type('string').describe("The status of this request's response."),
  }),
)

export type StandardBase = typeof StandardBaseSchema.infer

export const StatusSchema = type('string').describe("The status of this request's response.")

export type Status = typeof StatusSchema.infer

export const StatusBaseSchema = type({
  status: type('string').describe("The status of this request's response."),
})

export type StatusBase = typeof StatusBaseSchema.infer

export const StatusCountBaseSchema = type({
  'count?': type('number.integer').describe('The total number of results for this request.'),
  status: type('string').describe("The status of this request's response."),
})

export type StatusCountBase = typeof StatusCountBaseSchema.infer

export const StockSymbolSchema = type('string').describe(
  'The exchange symbol that this item is traded under.',
)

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
})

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
})

export type StocksOpenClose = typeof StocksOpenCloseSchema.infer

export const StocksSnapshotLastQuoteSchema = type({
  P: type('number').describe('The ask price.'),
  S: type('number.integer').describe('The ask size in lots.'),
  p: type('number').describe('The bid price.'),
  s: type('number.integer').describe('The bid size in lots.'),
  t: type('number.integer').describe(
    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  ),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
)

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
})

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
)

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
})

export type StocksV2Trades = typeof StocksV2TradesSchema.infer

export const SymbolPairSchema = type('string').describe(
  'The symbol pair that was evaluated from the request.',
)

export type SymbolPair = typeof SymbolPairSchema.infer

export const TapeSchema = type('number.integer').describe(
  'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
)

export type Tape = typeof TapeSchema.infer

export const TickerBaseSchema = type({
  ticker: type('string').describe('The exchange symbol that this item is traded under.'),
})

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
})

export type TickerResults = typeof TickerResultsSchema.infer

export const TickerSymbolSchema = type('string').describe(
  'The exchange symbol that this item is traded under.',
)

export type TickerSymbol = typeof TickerSymbolSchema.infer

export const TimestampSchema = type('number.integer').describe(
  'The Unix millisecond timestamp for the start of the aggregate window.',
)

export type Timestamp = typeof TimestampSchema.infer

export const TimestampExchangeSchema = type('number.integer').describe(
  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
)

export type TimestampExchange = typeof TimestampExchangeSchema.infer

export const TimestampSIPSchema = type('number.integer').describe(
  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
)

export type TimestampSIP = typeof TimestampSIPSchema.infer

export const TimestampTRFSchema = type('number.integer').describe(
  'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
)

export type TimestampTRF = typeof TimestampTRFSchema.infer

export const TodaysChangeSchema = type('number').describe(
  'The value of the change from the previous day.',
)

export type TodaysChange = typeof TodaysChangeSchema.infer

export const TodaysChangePercSchema = type('number').describe(
  'The percentage change since the previous day.',
)

export type TodaysChangePerc = typeof TodaysChangePercSchema.infer

export const TradeDetailsMapItemSchema = type({
  'name?': type('string').describe('Name of the trade detail item'),
  'type?': type('string').describe('Actual type of the trade detail item'),
})

export type TradeDetailsMapItem = typeof TradeDetailsMapItemSchema.infer

export const TradeExchangeSchema = type('number.integer').describe(
  'The exchange that this trade happened on.',
)

export type TradeExchange = typeof TradeExchangeSchema.infer

export const TradeIdSchema = type('string').describe(
  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
)

export type TradeId = typeof TradeIdSchema.infer

export const UpdatedSchema = type('number.integer').describe('The last updated timestamp.')

export type Updated = typeof UpdatedSchema.infer

export const V1LastBaseSchema = type({
  request_id: type('string').describe('A request id assigned by the server.'),
  status: type('string').describe("The status of this request's response."),
  symbol: type('string').describe('The exchange symbol that this item is traded under.'),
})

export type V1LastBase = typeof V1LastBaseSchema.infer

export const V2AggsBaseSchema = type({
  adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
  queryCount: type('number.integer').describe(
    'The number of aggregates (minute or day) used to generate the response.',
  ),
  request_id: type('string').describe('A request id assigned by the server.'),
  resultsCount: type('number.integer').describe('The total number of results for this request.'),
  status: type('string').describe("The status of this request's response."),
})

export type V2AggsBase = typeof V2AggsBaseSchema.infer

export const V2LastBaseSchema = type({
  request_id: type('string').describe('A request id assigned by the server.'),
  status: type('string').describe("The status of this request's response."),
})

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
})

export type V2TicksBase = typeof V2TicksBaseSchema.infer

export const VolumeSchema = type('number').describe(
  'The trading volume of the symbol in the given time period.',
)

export type Volume = typeof VolumeSchema.infer

export const VolumeWeightSchema = type('number').describe('The volume weighted average price.')

export type VolumeWeight = typeof VolumeWeightSchema.infer

export const AggregateAdjustedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const AggregateDateParamsSchema = type('string')
export const AggregateLimitMax50000ParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AggregateMultiplierParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AggregateSortParamsSchema = type("'asc' | 'desc'")
export const AggregateTimeFromParamsSchema = type('string')
export const AggregateTimeToParamsSchema = type('string')
export const AggregateTimespanParamsSchema = type(
  "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
)
export const CryptoTickerPathParamParamsSchema = type('string')
export const CryptoTickersQueryParamParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const ForexTickerPathParamParamsSchema = type('string')
export const ForexTickersQueryParamParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const GeneralTickerPathParamParamsSchema = type('string')
export const IncludeOTCParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const IndicesAggregateTimeFromParamsSchema = type('string')
export const IndicesAggregateTimeToParamsSchema = type('string')
export const IndicesTickerPathParamParamsSchema = type('string')
export const LimitMax10000ParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LimitMax50000ParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LimitNoMaxParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OptionsTickerPathParamParamsSchema = type('string')
export const ReverseOrderParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const SnapshotDirectionParamsSchema = type("'gainers' | 'losers'")
export const StocksTickerPathParamParamsSchema = type('string')
export const TickersQueryParamParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')

export const ApiKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' }

export const ConflictResponse = { description: 'Parameter is invalid or incorrect.' }
export const DefaultErrorResponse = { description: 'Unexpected error' }
export const NotFoundResponse = { description: 'The specified resource was not found' }
export const UnauthorizedResponse = {
  description: 'Unauthorized - Check our API Key and account status',
}

export const getBenzingaV1AnalystInsightsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'last_updated?': 'string',
      'last_updated.gt?': 'string',
      'last_updated.gte?': 'string',
      'last_updated.lt?': 'string',
      'last_updated.lte?': 'string',
      'firm?': 'string',
      'firm.any_of?': 'string',
      'firm.gt?': 'string',
      'firm.gte?': 'string',
      'firm.lt?': 'string',
      'firm.lte?': 'string',
      'rating_action?': 'string',
      'rating_action.any_of?': 'string',
      'rating_action.gt?': 'string',
      'rating_action.gte?': 'string',
      'rating_action.lt?': 'string',
      'rating_action.lte?': 'string',
      'benzinga_firm_id?': 'string',
      'benzinga_firm_id.any_of?': 'string',
      'benzinga_firm_id.gt?': 'string',
      'benzinga_firm_id.gte?': 'string',
      'benzinga_firm_id.lt?': 'string',
      'benzinga_firm_id.lte?': 'string',
      'benzinga_rating_id?': 'string',
      'benzinga_rating_id.any_of?': 'string',
      'benzinga_rating_id.gt?': 'string',
      'benzinga_rating_id.gte?': 'string',
      'benzinga_rating_id.lt?': 'string',
      'benzinga_rating_id.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'benzinga_firm_id?': type('string').describe(
            'The identifier used by Benzinga for the firm record.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'benzinga_rating_id?': type('string').describe(
            'The identifier used by Benzinga for the rating record.',
          ),
          'company_name?': type('string').describe('The name of the company being rated.'),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
          ),
          'firm?': type('string').describe(
            'The name of the research firm or investment bank issuing the rating.',
          ),
          'insight?': type('string').describe(
            'Narrative commentary or reasoning provided by the analyst or firm to explain the rating or price target.',
          ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
          ),
          'price_target?': type('number').describe('The current price target set by the analyst.'),
          'rating?': type('string').describe('The current rating set by the analyst.'),
          'rating_action?': type('string').describe(
            "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
          ),
          'ticker?': type('string').describe('The stock symbol of the company being rated.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV1AnalystsHandler = defineHandler({
  query: {
    '~standard': type({
      'benzinga_id?': 'string',
      'benzinga_id.any_of?': 'string',
      'benzinga_id.gt?': 'string',
      'benzinga_id.gte?': 'string',
      'benzinga_id.lt?': 'string',
      'benzinga_id.lte?': 'string',
      'benzinga_firm_id?': 'string',
      'benzinga_firm_id.any_of?': 'string',
      'benzinga_firm_id.gt?': 'string',
      'benzinga_firm_id.gte?': 'string',
      'benzinga_firm_id.lt?': 'string',
      'benzinga_firm_id.lte?': 'string',
      'firm_name?': 'string',
      'firm_name.any_of?': 'string',
      'firm_name.gt?': 'string',
      'firm_name.gte?': 'string',
      'firm_name.lt?': 'string',
      'firm_name.lte?': 'string',
      'full_name?': 'string',
      'full_name.any_of?': 'string',
      'full_name.gt?': 'string',
      'full_name.gte?': 'string',
      'full_name.lt?': 'string',
      'full_name.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'benzinga_firm_id?': type('string').describe(
            'The unique identifier assigned by Benzinga to the research firm or investment bank.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'firm_name?': type('string').describe(
            'The name of the research firm or investment bank issuing the ratings.',
          ),
          'full_name?': type('string').describe(
            'The full name of the analyst associated with the ratings.',
          ),
          'last_updated?': type('string').describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the analyst record was last updated in the system.',
          ),
          'overall_avg_return?': type('number').describe(
            'The average percent price difference per rating since the date of recommendation.',
          ),
          'overall_avg_return_percentile?': type('number').describe(
            "The analyst's percentile rank based on average return, relative to other analysts.",
          ),
          'overall_success_rate?': type('number').describe(
            'The percentage of gain/loss ratings that resulted in a gain overall.',
          ),
          'smart_score?': type('number').describe(
            'A weighted average of the total_ratings_percentile, overall_avg_return_percentile, and overall_success_rate.',
          ),
          'total_ratings?': type('number').describe(
            'The total number of ratings issued by the analyst included in the performance calculation.',
          ),
          'total_ratings_percentile?': type('number').describe(
            "The analyst's percentile rank based on the total number of ratings issued, relative to other analysts.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV1BullsBearsSayHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'benzinga_id?': 'string',
      'benzinga_id.any_of?': 'string',
      'benzinga_id.gt?': 'string',
      'benzinga_id.gte?': 'string',
      'benzinga_id.lt?': 'string',
      'benzinga_id.lte?': 'string',
      'last_updated?': 'string',
      'last_updated.gt?': 'string',
      'last_updated.gte?': 'string',
      'last_updated.lt?': 'string',
      'last_updated.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'bear_case?': type('string').describe(
            'A concise summary of the bearish investment thesis, highlighting potential risks, challenges, and reasons why the stock could decline in value.',
          ),
          'benzinga_id?': type('string').describe(
            'The unique identifier used by Benzinga for this bull/bear case record.',
          ),
          'bull_case?': type('string').describe(
            'A concise summary of the bullish investment thesis, highlighting positive aspects, growth opportunities, and reasons why the stock could appreciate in value.',
          ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the bull/bear case was last updated in the system.',
          ),
          'ticker?': type('string').describe(
            'The stock ticker symbol for the company associated with the bull and bear case summaries.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV1ConsensusRatingsTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          buy_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Buy' ratings from contributing analysts."),
          'consensus_price_target?': type('number').describe(
            'The average price target across all analysts, rounded to 2 decimal places.',
          ),
          'consensus_rating?': type('string').describe(
            "The overall rating category determined by the average consensus weight. Possible values: 'strong_buy', 'buy', 'hold', 'sell', 'strong_sell'.",
          ),
          'consensus_rating_value?': type('number').describe(
            'The numerical average of all consensus weights, rounded to 2 decimal places. Scale ranges from 1 (Strong Sell) to 5 (Strong Buy).',
          ),
          'high_price_target?': type('number').describe(
            'The highest price target among all contributing analysts.',
          ),
          hold_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Hold' ratings from contributing analysts."),
          'low_price_target?': type('number').describe(
            'The lowest price target among all contributing analysts.',
          ),
          price_target_contributors: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of unique analysts contributing price targets.'),
          ratings_contributors: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The number of unique analysts contributing to the overall ratings consensus.',
            ),
          sell_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Sell' ratings from contributing analysts."),
          strong_buy_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Strong Buy' ratings from contributing analysts."),
          strong_sell_ratings: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("The count of 'Strong Sell' ratings from contributing analysts."),
          'ticker?': type('string').describe('The requested ticker.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV1EarningsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'importance?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.any_of?': 'string',
      'importance.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': 'string',
      'last_updated.any_of?': 'string',
      'last_updated.gt?': 'string',
      'last_updated.gte?': 'string',
      'last_updated.lt?': 'string',
      'last_updated.lte?': 'string',
      'date_status?': 'string',
      'date_status.any_of?': 'string',
      'date_status.gt?': 'string',
      'date_status.gte?': 'string',
      'date_status.lt?': 'string',
      'date_status.lte?': 'string',
      'eps_surprise_percent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.any_of?': 'string',
      'eps_surprise_percent.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'eps_surprise_percent.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.any_of?': 'string',
      'revenue_surprise_percent.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'revenue_surprise_percent.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fiscal_year?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.any_of?': 'string',
      'fiscal_year.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_period?': 'string',
      'fiscal_period.any_of?': 'string',
      'fiscal_period.gt?': 'string',
      'fiscal_period.gte?': 'string',
      'fiscal_period.lt?': 'string',
      'fiscal_period.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'actual_eps?': type('number').describe(
            'The actual earnings per share (EPS) reported by the company for the given period.',
          ),
          'actual_revenue?': type('number').describe(
            'The actual revenue reported by the company for the given fiscal period.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'company_name?': type('string').describe('The name of the company releasing earnings.'),
          'currency?': type('string').describe(
            'The ISO 4217 currency code indicating the denomination in which the figures are reported.',
          ),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the earnings are scheduled or were reported.',
          ),
          'date_status?': type('string').describe(
            'Indicates whether the date of the earnings report has been confirmed. Possible values include: projected, confirmed.',
          ),
          'eps_method?': type('string').describe(
            'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
          ),
          'eps_surprise?': type('number').describe(
            'The difference between the actual and estimated EPS.',
          ),
          'eps_surprise_percent?': type('number').describe(
            'The EPS surprise relative to the estimate, as a decimal fraction (0.75 = 75%), calculated as eps_surprise divided by the absolute value of estimated_eps. Positive is a beat and negative a miss, even when the estimate is negative. When the estimate is 0 the value is 1 or -1, and estimates near 0 give very large values.',
          ),
          'estimated_eps?': type('number').describe(
            'The analyst consensus estimate for earnings per share (EPS) for the given period.',
          ),
          'estimated_revenue?': type('number').describe(
            "The analyst consensus estimate for the company's revenue in the given period.",
          ),
          'fiscal_period?': type('string').describe(
            'The fiscal period for which the earnings are reported. Examples include: Q1, Q2, H1, FY.',
          ),
          'fiscal_year?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal year in which the earnings period falls.'),
          'importance?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
            ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
          ),
          'notes?': type('string').describe(
            'Additional context, commentary, or clarifying notes related to the earnings event.',
          ),
          'previous_eps?': type('number').describe(
            "The company's reported earnings per share (EPS) for the previous comparable period.",
          ),
          'previous_revenue?': type('number').describe(
            "The company's revenue for the previous comparable fiscal period.",
          ),
          'revenue_method?': type('string').describe(
            'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), adj (adjusted, non-GAAP figures that exclude certain items like one-time charges or divestitures), and rental (revenue specifically derived from rental operations, typically used by REITs, leasing companies, or businesses with a rental-based model).',
          ),
          'revenue_surprise?': type('number').describe(
            'The difference between the actual and estimated revenue.',
          ),
          'revenue_surprise_percent?': type('number').describe(
            'The revenue surprise relative to the estimate, as a decimal fraction (0.126 = 12.6%), calculated as revenue_surprise divided by the absolute value of estimated_revenue. Positive is a beat and negative a miss.',
          ),
          'ticker?': type('string').describe('The stock symbol of the company reporting earnings.'),
          'time?': type('string').describe(
            'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV1FirmsHandler = defineHandler({
  query: {
    '~standard': type({
      'benzinga_id?': 'string',
      'benzinga_id.any_of?': 'string',
      'benzinga_id.gt?': 'string',
      'benzinga_id.gte?': 'string',
      'benzinga_id.lt?': 'string',
      'benzinga_id.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'currency?': type('string').describe(
            'Primary currency used by the financial firm, with some entries having null values.',
          ),
          'last_updated?': type('string').describe(
            "Timestamp indicating when the firm's information was last modified or verified in the database.",
          ),
          'name?': type('string').describe(
            'The name of a research firm or investment bank which issues ratings.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV1GuidanceHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'positioning?': 'string',
      'positioning.any_of?': 'string',
      'positioning.gt?': 'string',
      'positioning.gte?': 'string',
      'positioning.lt?': 'string',
      'positioning.lte?': 'string',
      'importance?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.any_of?': 'string',
      'importance.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': 'string',
      'last_updated.any_of?': 'string',
      'last_updated.gt?': 'string',
      'last_updated.gte?': 'string',
      'last_updated.lt?': 'string',
      'last_updated.lte?': 'string',
      'fiscal_year?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.any_of?': 'string',
      'fiscal_year.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_period?': 'string',
      'fiscal_period.any_of?': 'string',
      'fiscal_period.gt?': 'string',
      'fiscal_period.gte?': 'string',
      'fiscal_period.lt?': 'string',
      'fiscal_period.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'benzinga_id?': type('string').describe(
            'A unique identifier assigned by Benzinga to the guidance record.',
          ),
          'company_name?': type('string').describe('The name of the company issuing guidance.'),
          'currency?': type('string').describe(
            'The ISO 4217 code representing the currency in which the company issued its guidance figures.',
          ),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the guidance was issued.',
          ),
          'eps_method?': type('string').describe(
            'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
          ),
          'estimated_eps_guidance?': type('number').describe(
            "The analyst consensus EPS estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
          ),
          'estimated_revenue_guidance?': type('number').describe(
            "The analyst consensus revenue estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
          ),
          'fiscal_period?': type('string').describe(
            'The fiscal quarter to which the guidance applies, such as Q1, Q2, Q3, or Q4.',
          ),
          'fiscal_year?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The fiscal year corresponding to the period for which the guidance is issued.',
            ),
          'importance?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
            ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
          ),
          'max_eps_guidance?': type('number').describe(
            'The highest EPS value the company expects for the fiscal period if a range was provided.',
          ),
          'max_revenue_guidance?': type('number').describe(
            'The highest revenue figure the company expects for the fiscal period if a range was provided.',
          ),
          'min_eps_guidance?': type('number').describe(
            'The lowest EPS value the company expects for the fiscal period if a range was provided.',
          ),
          'min_revenue_guidance?': type('number').describe(
            'The lowest revenue figure the company expects for the fiscal period if a range was provided.',
          ),
          'notes?': type('string').describe(
            'Additional descriptive text or commentary provided about the guidance record.',
          ),
          'positioning?': type('string').describe(
            "Indicates how a particular guidance value is presented relative to other figures disclosed by the company. Possible values are 'primary' (the emphasized figure) and 'secondary' (a supporting or alternate figure)",
          ),
          'previous_max_eps_guidance?': type('number').describe(
            'The highest EPS value issued in a previous guidance record for the same fiscal period.',
          ),
          'previous_max_revenue_guidance?': type('number').describe(
            'The highest revenue value issued in a previous guidance record for the same fiscal period.',
          ),
          'previous_min_eps_guidance?': type('number').describe(
            'The lowest EPS value issued in a previous guidance record for the same fiscal period.',
          ),
          'previous_min_revenue_guidance?': type('number').describe(
            'The lowest revenue value issued in a previous guidance record for the same fiscal period.',
          ),
          'release_type?': type('string').describe(
            "Indicates whether the guidance was issued as part of a scheduled earnings release ('official') or as an unscheduled update ('preliminary').",
          ),
          'revenue_method?': type('string').describe(
            'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles) and adj (adjusted, non-GAAP).',
          ),
          'ticker?': type('string').describe('The stock symbol of the company issuing guidance.'),
          'time?': type('string').describe(
            'The time of day the guidance was announced, in HH:mm:ss format.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV1RatingsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'importance?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'importance.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'last_updated?': 'string',
      'last_updated.gt?': 'string',
      'last_updated.gte?': 'string',
      'last_updated.lt?': 'string',
      'last_updated.lte?': 'string',
      'rating_action?': 'string',
      'rating_action.any_of?': 'string',
      'rating_action.gt?': 'string',
      'rating_action.gte?': 'string',
      'rating_action.lt?': 'string',
      'rating_action.lte?': 'string',
      'price_target_action?': 'string',
      'price_target_action.any_of?': 'string',
      'price_target_action.gt?': 'string',
      'price_target_action.gte?': 'string',
      'price_target_action.lt?': 'string',
      'price_target_action.lte?': 'string',
      'benzinga_id?': 'string',
      'benzinga_id.any_of?': 'string',
      'benzinga_id.gt?': 'string',
      'benzinga_id.gte?': 'string',
      'benzinga_id.lt?': 'string',
      'benzinga_id.lte?': 'string',
      'benzinga_analyst_id?': 'string',
      'benzinga_analyst_id.any_of?': 'string',
      'benzinga_analyst_id.gt?': 'string',
      'benzinga_analyst_id.gte?': 'string',
      'benzinga_analyst_id.lt?': 'string',
      'benzinga_analyst_id.lte?': 'string',
      'benzinga_firm_id?': 'string',
      'benzinga_firm_id.any_of?': 'string',
      'benzinga_firm_id.gt?': 'string',
      'benzinga_firm_id.gte?': 'string',
      'benzinga_firm_id.lt?': 'string',
      'benzinga_firm_id.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'adjusted_price_target?': type('number').describe(
            'The current price target adjusted for stock splits and dividends.',
          ),
          'analyst?': type('string').describe(
            'The name of the individual analyst who issued the rating.',
          ),
          'benzinga_analyst_id?': type('string').describe(
            'The identifier used by Benzinga for this analyst.',
          ),
          'benzinga_calendar_url?': type('string').describe(
            'A link to the Benzinga calendar page for this ticker',
          ),
          'benzinga_firm_id?': type('string').describe(
            'The identifier used by Benzinga for this firm.',
          ),
          'benzinga_id?': type('string').describe(
            'The identifier used by Benzinga for this record.',
          ),
          'benzinga_news_url?': type('string').describe(
            'A link to the Benzinga articles page for this ticker',
          ),
          'company_name?': type('string').describe('The name of the company being rated.'),
          'currency?': type('string').describe(
            'The ISO 4217 currency code in which the price target is denominated.',
          ),
          'date?': type('string').describe(
            'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
          ),
          'firm?': type('string').describe(
            'The name of the research firm or investment bank issuing the rating.',
          ),
          'importance?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'A subjective indicator of the importance of the earnings event, on a scale from 0 (lowest) to 5 (highest).',
            ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
          ),
          'notes?': type('string').describe('Additional context or commentary.'),
          'previous_adjusted_price_target?': type('number').describe(
            'The previous price target adjusted for stock splits and dividends.',
          ),
          'previous_price_target?': type('number').describe(
            'The previous price target set by the analyst.',
          ),
          'previous_rating?': type('string').describe('The previous rating set by the analyst.'),
          'price_percent_change?': type('number').describe(
            'The percentage change in price target if price target and previous price target exists',
          ),
          'price_target?': type('number').describe('The current price target set by the analyst.'),
          'price_target_action?': type('string').describe(
            'The description of the directional change in price target. Possible values include: raises, lowers, maintains, announces, sets.',
          ),
          'rating?': type('string').describe('The current rating set by the analyst.'),
          'rating_action?': type('string').describe(
            "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
          ),
          'ticker?': type('string').describe('The stock symbol of the company being rated.'),
          'time?': type('string').describe(
            'The time (formatted as 24-hour HH:MM:SS UTC) when the rating was issued.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getBenzingaV2NewsHandler = defineHandler({
  query: {
    '~standard': type({
      'published?': 'string',
      'published.gt?': 'string',
      'published.gte?': 'string',
      'published.lt?': 'string',
      'published.lte?': 'string',
      'channels?': 'string',
      'channels.all_of?': 'string',
      'channels.any_of?': 'string',
      'tags?': 'string',
      'tags.all_of?': 'string',
      'tags.any_of?': 'string',
      'author?': 'string',
      'author.any_of?': 'string',
      'author.gt?': 'string',
      'author.gte?': 'string',
      'author.lt?': 'string',
      'author.lte?': 'string',
      'stocks?': 'string',
      'stocks.all_of?': 'string',
      'stocks.any_of?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          author: type('string').describe(
            'The name of the journalist or entity that authored the news article.',
          ),
          benzinga_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The identifier used by Benzinga for this record.'),
          'body?': type('string').describe('The full text content of the news article.'),
          'channels?': type('string[]').describe(
            "A list of categories or topics that the article belongs to (e.g., 'News', 'Price Target').",
          ),
          'images?': type('string[]').describe('A list of images associated with the article.'),
          last_updated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was last updated in the system.',
          ),
          published: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was originally published.',
          ),
          'tags?': type('string[]').describe(
            'A list of tags that describe the themes or content of the article.',
          ),
          'teaser?': type('string').describe(
            "A short summary or lead-in to the news article's content.",
          ),
          'tickers?': type('string[]').describe(
            'A list of stock or crypto tickers mentioned in the article.',
          ),
          title: type('string').describe('The headline of the news article.'),
          url: type('string').describe('The direct link to the source of the news article.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getConsumerSpendingEuV1MerchantAggregatesHandler = defineHandler({
  query: {
    '~standard': type({
      'transaction_date?': 'string',
      'transaction_date.gt?': 'string',
      'transaction_date.gte?': 'string',
      'transaction_date.lt?': 'string',
      'transaction_date.lte?': 'string',
      'name?': 'string',
      'name.any_of?': 'string',
      'name.gt?': 'string',
      'name.gte?': 'string',
      'name.lt?': 'string',
      'name.lte?': 'string',
      'user_country?': "'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'",
      'user_country.any_of?': "'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'",
      'channel?': "'online' | 'offline' | 'bnpl'",
      'channel.any_of?': "'online' | 'offline' | 'bnpl'",
      'consumer_type?': "'consumer_credit' | 'consumer_debit' | 'open_banking'",
      'consumer_type.any_of?': "'consumer_credit' | 'consumer_debit' | 'open_banking'",
      'parent_name?': 'string',
      'parent_name.any_of?': 'string',
      'parent_name.gt?': 'string',
      'parent_name.gte?': 'string',
      'parent_name.lt?': 'string',
      'parent_name.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'channel?': type('string').describe(
            'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
          ),
          'consumer_type?': type('string').describe(
            'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
          ),
          'eight_day_rolling_category_accounts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
            ),
          'eight_day_rolling_total_accounts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
            ),
          'mcc_group?': type('string').describe(
            'Merchant category code group associated with the merchant or payment processor.',
          ),
          'merchant_industry?': type('string').describe(
            'Industry name based on GICS/BICS/ICB data classification for the merchant.',
          ),
          'merchant_ticker?': type('string').describe(
            'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
          ),
          'name?': type('string').describe(
            "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
          ),
          'parent_name?': type('string').describe(
            "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
          ),
          'published_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
          ),
          'spend_in_distinct_account_key_count?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
            ),
          'spend_in_spend?': type('number').describe(
            'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
          ),
          'spend_in_transaction_count?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The count of inbound transactions (refunds, returns).'),
          'spend_out_distinct_account_key_count?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
            ),
          'spend_out_spend?': type('number').describe(
            'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
          ),
          'spend_out_transaction_count?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The count of outbound transactions (purchases, payments).'),
          'total_accounts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
            ),
          'total_spend?': type('number').describe(
            'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
          ),
          'total_transactions?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The total count of all transactions (outbound + inbound).'),
          'transaction_currency?': type('string').describe(
            'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
          ),
          'transaction_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The calendar date when the consumer transactions occurred.'),
          'twenty_eight_day_rolling_category_accounts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
            ),
          'twenty_eight_day_rolling_total_accounts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
            ),
          'type?': type('string').describe(
            "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
          ),
          user_country: type('string').describe(
            "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getConsumerSpendingEuV1MerchantHierarchyHandler = defineHandler({
  query: {
    '~standard': type({
      'lookup_name?': 'string',
      'lookup_name.any_of?': 'string',
      'lookup_name.gt?': 'string',
      'lookup_name.gte?': 'string',
      'lookup_name.lt?': 'string',
      'lookup_name.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'listing_status?': "'public' | 'private'",
      'listing_status.any_of?': "'public' | 'private'",
      'active_from?': 'string',
      'active_from.gt?': 'string',
      'active_from.gte?': 'string',
      'active_from.lt?': 'string',
      'active_from.lte?': 'string',
      'active_to?': 'string',
      'active_to.gt?': 'string',
      'active_to.gte?': 'string',
      'active_to.lt?': 'string',
      'active_to.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'active_from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
          ),
          'active_to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
          ),
          'category?': type('string').describe(
            "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
          ),
          'grandparent_name?': type('string').describe(
            "Merchant's grandparent business name (Title Case).",
          ),
          'grandparent_ticker?': type('string').describe(
            "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
          ),
          'great_grandparent_name?': type('string').describe(
            "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
          ),
          'great_grandparent_ticker?': type('string').describe(
            "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
          ),
          'industry?': type('string').describe(
            'Industry classification based on GICS/BICS/ICB standards.',
          ),
          'industry_group?': type('string').describe(
            'Industry group classification based on GICS/BICS/ICB standards.',
          ),
          listing_status: type('string').describe(
            'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
          ),
          'lookup_name?': type('string').describe(
            "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
          ),
          'normalized_name?': type('string').describe(
            "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
          ),
          'parent_name?': type('string').describe(
            "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
          ),
          'parent_ticker?': type('string').describe(
            "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
          ),
          'sector?': type('string').describe(
            'Sector classification based on GICS/BICS/ICB standards.',
          ),
          'sub_industry?': type('string').describe(
            'Sub-industry classification based on GICS/BICS/ICB standards.',
          ),
          'ticker?': type('string').describe(
            'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getCryptoV1ExchangesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          id: type('string').describe(
            'Numeric identifier for the cryptocurrency exchange or trading platform.',
          ),
          name: type('string').describe(
            'Full official name of the cryptocurrency exchange or digital asset trading platform.',
          ),
          type: type('string').describe(
            "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
          ),
          'url?': type('string').describe('Official website URL of the cryptocurrency exchange.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getEtfGlobalV1AnalyticsHandler = defineHandler({
  query: {
    '~standard': type({
      'composite_ticker?': 'string',
      'composite_ticker.any_of?': 'string',
      'composite_ticker.gt?': 'string',
      'composite_ticker.gte?': 'string',
      'composite_ticker.lt?': 'string',
      'composite_ticker.lte?': 'string',
      'processed_date?': 'string',
      'processed_date.gt?': 'string',
      'processed_date.gte?': 'string',
      'processed_date.lt?': 'string',
      'processed_date.lte?': 'string',
      'effective_date?': 'string',
      'effective_date.gt?': 'string',
      'effective_date.gte?': 'string',
      'effective_date.lt?': 'string',
      'effective_date.lte?': 'string',
      'risk_total_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'risk_total_score.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reward_score.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_total_score.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_grade?': 'string',
      'quant_grade.any_of?': 'string',
      'quant_grade.gt?': 'string',
      'quant_grade.gte?': 'string',
      'quant_grade.lt?': 'string',
      'quant_grade.lte?': 'string',
      'quant_composite_technical?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_technical.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_sentiment.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_behavioral.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_fundamental.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_global.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quant_composite_quality.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF product on exchanges.',
          ),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          'quant_composite_behavioral?': type('number').describe(
            'Behavioral analysis score measuring investor psychology and market behavior patterns.',
          ),
          'quant_composite_fundamental?': type('number').describe(
            'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
          ),
          'quant_composite_global?': type('number').describe(
            'Overall global theme score combining sector and country analysis for macro investment views.',
          ),
          'quant_composite_quality?': type('number').describe(
            'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
          ),
          'quant_composite_sentiment?': type('number').describe(
            'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
          ),
          'quant_composite_technical?': type('number').describe(
            'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
          ),
          'quant_fundamental_div?': type('number').describe(
            "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
          ),
          'quant_fundamental_pb?': type('number').describe(
            "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
          ),
          'quant_fundamental_pcf?': type('number').describe(
            "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
          ),
          'quant_fundamental_pe?': type('number').describe(
            "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
          ),
          'quant_global_country?': type('number').describe(
            'Quantitative score analyzing global country themes and country-specific market factors.',
          ),
          'quant_global_sector?': type('number').describe(
            'Quantitative score analyzing global sector themes and sector-specific performance factors.',
          ),
          'quant_grade?': type('string').describe(
            "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
          ),
          'quant_quality_diversification?': type('number').describe(
            'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
          ),
          'quant_quality_firm?': type('number').describe(
            "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
          ),
          'quant_quality_liquidity?': type('number').describe(
            'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
          ),
          'quant_sentiment_iv?': type('number').describe(
            'Market sentiment score derived from implied volatility levels in options markets.',
          ),
          'quant_sentiment_pc?': type('number').describe(
            'Market sentiment score derived from put/call option ratios and options activity.',
          ),
          'quant_sentiment_si?': type('number').describe(
            'Market sentiment score based on short interest levels and short selling activity.',
          ),
          'quant_technical_it?': type('number').describe(
            'Intermediate-term technical analysis score evaluating medium-term price trends.',
          ),
          'quant_technical_lt?': type('number').describe(
            'Long-term technical analysis score assessing extended price trend patterns.',
          ),
          'quant_technical_st?': type('number').describe(
            'Short-term technical analysis score based on recent price movements and trading patterns.',
          ),
          'quant_total_score?': type('number').describe(
            "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
          ),
          'reward_score?': type('number').describe(
            "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
          ),
          'risk_country?': type('number').describe(
            "A component score assessing country-specific risks based on the ETF's geographic exposure.",
          ),
          'risk_deviation?': type('number').describe(
            'A component score measuring how much the ETF deviates from expected performance.',
          ),
          'risk_efficiency?': type('number').describe(
            'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
          ),
          'risk_liquidity?': type('number').describe(
            'A component score measuring the liquidity risk and ease of trading the ETF.',
          ),
          'risk_structure?': type('number').describe(
            "A component score evaluating risks related to the ETF's structural design and mechanics.",
          ),
          'risk_total_score?': type('number').describe(
            "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
          ),
          'risk_volatility?': type('number').describe(
            "A component score measuring the volatility risk of the ETF's price movements.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getEtfGlobalV1ConstituentsHandler = defineHandler({
  query: {
    '~standard': type({
      'composite_ticker?': 'string',
      'composite_ticker.any_of?': 'string',
      'composite_ticker.gt?': 'string',
      'composite_ticker.gte?': 'string',
      'composite_ticker.lt?': 'string',
      'composite_ticker.lte?': 'string',
      'constituent_ticker?': 'string',
      'constituent_ticker.any_of?': 'string',
      'constituent_ticker.gt?': 'string',
      'constituent_ticker.gte?': 'string',
      'constituent_ticker.lt?': 'string',
      'constituent_ticker.lte?': 'string',
      'effective_date?': 'string',
      'effective_date.gt?': 'string',
      'effective_date.gte?': 'string',
      'effective_date.lt?': 'string',
      'effective_date.lte?': 'string',
      'processed_date?': 'string',
      'processed_date.gt?': 'string',
      'processed_date.gte?': 'string',
      'processed_date.lt?': 'string',
      'processed_date.lte?': 'string',
      'us_code?': 'string',
      'us_code.any_of?': 'string',
      'us_code.gt?': 'string',
      'us_code.gte?': 'string',
      'us_code.lt?': 'string',
      'us_code.lte?': 'string',
      'isin?': 'string',
      'isin.any_of?': 'string',
      'isin.gt?': 'string',
      'isin.gte?': 'string',
      'isin.lt?': 'string',
      'isin.lte?': 'string',
      'figi?': 'string',
      'figi.any_of?': 'string',
      'figi.gt?': 'string',
      'figi.gte?': 'string',
      'figi.lt?': 'string',
      'figi.lte?': 'string',
      'sedol?': 'string',
      'sedol.any_of?': 'string',
      'sedol.gt?': 'string',
      'sedol.gte?': 'string',
      'sedol.lt?': 'string',
      'sedol.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'asset_class?': type('string').describe(
            'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
          ),
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol of the ETF that holds these constituent securities.',
          ),
          'constituent_name?': type('string').describe(
            'The full company or security name of the constituent holding.',
          ),
          constituent_rank: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
            ),
          'constituent_ticker?': type('string').describe(
            'The stock ticker symbol of the individual security held within the ETF.',
          ),
          'country_of_exchange?': type('string').describe(
            'The country where the exchange that lists this constituent security is located.',
          ),
          'currency_traded?': type('string').describe(
            'The local currency in which this constituent security is denominated and traded.',
          ),
          effective_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'exchange?': type('string').describe(
            'The name of the stock exchange where this constituent security is primarily traded.',
          ),
          'figi?': type('string').describe(
            'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
          ),
          'isin?': type('string').describe(
            'The International Securities Identification Number, a global standard for identifying securities.',
          ),
          'market_value?': type('number').describe(
            'The total market value of this constituent position held by the ETF.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          'security_type?': type('string').describe(
            "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
          ),
          'sedol?': type('string').describe(
            'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
          ),
          'shares_held?': type('number').describe(
            'The number of shares of this constituent security that the ETF currently owns.',
          ),
          'us_code?': type('string').describe(
            'A unique identifier code for the constituent security in US markets.',
          ),
          'weight?': type('number').describe(
            "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getEtfGlobalV1FundFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'processed_date?': 'string',
      'processed_date.gt?': 'string',
      'processed_date.gte?': 'string',
      'processed_date.lt?': 'string',
      'processed_date.lte?': 'string',
      'effective_date?': 'string',
      'effective_date.gt?': 'string',
      'effective_date.gte?': 'string',
      'effective_date.lt?': 'string',
      'effective_date.lte?': 'string',
      'composite_ticker?': 'string',
      'composite_ticker.any_of?': 'string',
      'composite_ticker.gt?': 'string',
      'composite_ticker.gte?': 'string',
      'composite_ticker.lt?': 'string',
      'composite_ticker.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF on exchanges.',
          ),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'fund_flow?': type('number').describe(
            'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
          ),
          'nav?': type('number').describe(
            "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          'shares_outstanding?': type('number').describe(
            'The total number of ETF shares currently issued and outstanding in the market.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getEtfGlobalV1ProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'processed_date?': 'string',
      'processed_date.gt?': 'string',
      'processed_date.gte?': 'string',
      'processed_date.lt?': 'string',
      'processed_date.lte?': 'string',
      'effective_date?': 'string',
      'effective_date.gt?': 'string',
      'effective_date.gte?': 'string',
      'effective_date.lt?': 'string',
      'effective_date.lte?': 'string',
      'composite_ticker?': 'string',
      'composite_ticker.any_of?': 'string',
      'composite_ticker.gt?': 'string',
      'composite_ticker.gte?': 'string',
      'composite_ticker.lt?': 'string',
      'composite_ticker.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'administrator?': type('string').describe('The administrator of the ETF.'),
          'advisor?': type('string').describe('The investment advisor of the ETF.'),
          'asset_class?': type('string').describe(
            'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
          ),
          'aum?': type('number').describe(
            'The total assets under management, representing the current market value of all assets held by the ETF.',
          ),
          'avg_daily_trading_volume?': type('number').describe(
            'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
          ),
          'bid_ask_spread?': type('number').describe(
            'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
          ),
          'call_volume?': type('number').describe('Call options volume.'),
          'category?': type('string').describe(
            "The broad investment category that describes the ETF's investment focus and strategy.",
          ),
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF product on exchanges.',
          ),
          'coupon_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Coupon exposure breakdown for fixed income ETFs.'),
          'creation_fee?': type('number').describe('The fee for creating new shares of the ETF.'),
          'creation_unit_size?': type('number').describe('The size of creation units for the ETF.'),
          'currency_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Currency exposure breakdown of the ETF.'),
          'custodian?': type('string').describe('The custodian of the ETF assets.'),
          'description?': type('string').describe(
            'The official name and description of the ETF product.',
          ),
          'development_class?': type('string').describe(
            'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
          ),
          'discount_premium?': type('number').describe('Discount or premium to net asset value.'),
          'distribution_frequency?': type('string').describe(
            'How frequently the ETF makes distributions.',
          ),
          'distributor?': type('string').describe('The distributor of the ETF.'),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'fee_waivers?': type('number').describe('Any fee waivers applied to the ETF.'),
          'fiscal_year_end?': type('string').describe('The fiscal year end date for the ETF.'),
          'focus?': type('string').describe(
            'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
          ),
          'futures_commission_merchant?': type('string').describe(
            'The futures commission merchant, if applicable.',
          ),
          'geographic_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Geographic exposure breakdown of the ETF.'),
          'inception_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date when this ETF was first launched and became available for trading.'),
          'industry_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Industry exposure breakdown of the ETF.'),
          'industry_group_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Industry group exposure breakdown of the ETF.'),
          'issuer?': type('string').describe(
            'The financial institution or fund company that created and sponsors this ETF.',
          ),
          'lead_market_maker?': type('string').describe('The lead market maker for the ETF.'),
          leverage_style: type('string').describe(
            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
          ),
          'levered_amount?': type('number').describe(
            'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
          ),
          'listing_exchange?': type('string').describe(
            'The primary exchange where the ETF is listed.',
          ),
          management_classification: type('string').describe(
            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
          ),
          'management_fee?': type('number').describe(
            "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
          ),
          'maturity_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Maturity exposure breakdown for fixed income ETFs.'),
          'net_expenses?': type('number').describe('Net expenses after waivers.'),
          'num_holdings?': type('number').describe('Number of holdings in the ETF.'),
          'options_available?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Availability of options on the ETF.'),
          'options_volume?': type('number').describe('Options trading volume for the ETF.'),
          'other_expenses?': type('number').describe('Other expenses charged by the ETF.'),
          'portfolio_manager?': type('string').describe('The portfolio manager of the ETF.'),
          'primary_benchmark?': type('string').describe(
            'The main index or benchmark that this ETF is designed to track or replicate.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          product_type: type('string').describe(
            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
          ),
          'put_call_ratio?': type('number').describe('Put/call ratio for options on the ETF.'),
          'put_volume?': type('number').describe('Put options volume.'),
          'region?': type('string').describe(
            'The geographic region or area of the world where the ETF concentrates its investments.',
          ),
          'sector_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Sector exposure breakdown of the ETF.'),
          'short_interest?': type('number').describe('Short interest in the ETF.'),
          'subadvisor?': type('string').describe('The subadvisor of the ETF, if applicable.'),
          'subindustry_exposure?': type(type({ key: 'string', value: 'number' }))
            .array()
            .describe('Sub-industry exposure breakdown of the ETF.'),
          'tax_classification?': type('string').describe(
            'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
          ),
          'total_expenses?': type('number').describe(
            'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
          ),
          'transfer_agent?': type('string').describe('The transfer agent for the ETF.'),
          'trustee?': type('string').describe('The trustee of the ETF.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getEtfGlobalV1TaxonomiesHandler = defineHandler({
  query: {
    '~standard': type({
      'processed_date?': 'string',
      'processed_date.gt?': 'string',
      'processed_date.gte?': 'string',
      'processed_date.lt?': 'string',
      'processed_date.lte?': 'string',
      'effective_date?': 'string',
      'effective_date.gt?': 'string',
      'effective_date.gte?': 'string',
      'effective_date.lt?': 'string',
      'effective_date.lte?': 'string',
      'composite_ticker?': 'string',
      'composite_ticker.any_of?': 'string',
      'composite_ticker.gt?': 'string',
      'composite_ticker.gte?': 'string',
      'composite_ticker.lt?': 'string',
      'composite_ticker.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'asset_class?': type('string').describe(
            'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
          ),
          'category?': type('string').describe(
            "The broad investment category that describes the ETF's investment focus and strategy.",
          ),
          'composite_ticker?': type('string').describe(
            'The stock ticker symbol used to identify this ETF product on exchanges.',
          ),
          'country?': type('string').describe(
            'The specific country focus of the ETF, if applicable.',
          ),
          'credit_quality_rating?': type('string').describe(
            'Credit quality rating for fixed income ETFs.',
          ),
          'description?': type('string').describe(
            'The official name and description of the ETF product.',
          ),
          'development_class?': type('string').describe(
            'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
          ),
          'duration?': type('string').describe(
            'The duration characteristics for fixed income ETFs.',
          ),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          ),
          'esg?': type('string').describe('Environmental, Social, and Governance characteristics.'),
          'exposure_mechanism?': type('string').describe('The mechanism used to achieve exposure.'),
          'factor?': type('string').describe('Factor exposure characteristics of the ETF.'),
          'focus?': type('string').describe(
            'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
          ),
          'hedge_reset?': type('string').describe('The frequency of hedge reset, if applicable.'),
          'holdings_disclosure_frequency?': type('string').describe(
            'How frequently holdings are disclosed.',
          ),
          'inception_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date when this ETF was first launched and became available for trading.'),
          'isin?': type('string').describe(
            'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
          ),
          'issuer?': type('string').describe(
            'The financial institution or fund company that created and sponsors this ETF.',
          ),
          'leverage_reset?': type('string').describe(
            'The frequency of leverage reset, if applicable.',
          ),
          leverage_style: type('string').describe(
            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
          ),
          'levered_amount?': type('number').describe(
            'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
          ),
          management_classification: type('string').describe(
            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
          ),
          'management_style?': type('string').describe(
            'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
          ),
          'maturity?': type('string').describe('The maturity profile for fixed income ETFs.'),
          'objective?': type('string').describe('The primary investment objective of the ETF.'),
          'primary_benchmark?': type('string').describe(
            'The main index or benchmark that this ETF is designed to track or replicate.',
          ),
          'processed_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date showing when ETF Global received and processed the data.'),
          product_type: type('string').describe(
            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
          ),
          'rebalance_frequency?': type('string').describe(
            'How frequently the ETF rebalances its holdings.',
          ),
          'reconstitution_frequency?': type('string').describe(
            'How frequently the index is reconstituted.',
          ),
          'region?': type('string').describe(
            'The geographic region or area of the world where the ETF concentrates its investments.',
          ),
          'secondary_objective?': type('string').describe(
            'The secondary investment objective, if applicable.',
          ),
          'selection_methodology?': type('string').describe(
            'The methodology used to select securities.',
          ),
          'selection_universe?': type('string').describe(
            'The universe from which securities are selected.',
          ),
          'strategic_focus?': type('string').describe('The strategic investment focus of the ETF.'),
          'targeted_focus?': type('string').describe('The targeted investment focus of the ETF.'),
          'tax_classification?': type('string').describe(
            'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
          ),
          'us_code?': type('string').describe(
            'A unique identifier code that identifies this ETF in US markets.',
          ),
          'weighting_methodology?': type('string').describe(
            'The methodology used to weight holdings.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFedV1FundingConditionsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Calendar date of the observation (YYYY-MM-DD).'),
          'effective_fed_funds_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Federal Funds Effective Rate as a percentage (DFF series from FRED); published daily.',
            ),
          'effective_fed_funds_volume?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Total transaction volume underlying the effective federal funds rate calculation, in billions of U.S. dollars; reported on business days.',
            ),
          'fed_funds_target_lower?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Lower bound of the federal funds target range as a percentage (DFEDTARL series from FRED); posted every calendar day.',
            ),
          'fed_funds_target_upper?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Upper bound of the federal funds target range as a percentage (DFEDTARU series from FRED); posted every calendar day.',
            ),
          'fed_overnight_repo_treasury_amount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'NY Fed overnight repo operation amount against Treasury collateral, in billions of U.S. dollars (RPONTSYD series from FRED); reported on business days.',
            ),
          'fed_overnight_reverse_repo_treasury_amount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'NY Fed overnight reverse repo operation amount against Treasury collateral, in billions of U.S. dollars (RRPONTSYD series from FRED); reported on business days.',
            ),
          'financial_commercial_paper_90d_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '90-day AA financial commercial paper interest rate as a percentage, quoted on a discount basis (DCPF3M series from FRED); reported on business days, with occasional source-level gaps.',
            ),
          'interest_on_reserve_balances?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Interest rate paid on reserve balances as a percentage (IORB series from FRED); posted every calendar day.',
            ),
          'nonfinancial_commercial_paper_90d_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '90-day AA nonfinancial commercial paper interest rate as a percentage, quoted on a discount basis (DCPN3M series from FRED); reported on business days, with occasional source-level gaps.',
            ),
          'obfr_25th_percentile?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '25th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
            ),
          'obfr_75th_percentile?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '75th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
            ),
          'obfr_volume?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Total transaction volume underlying the OBFR calculation, in billions of U.S. dollars; reported on business days.',
            ),
          'overnight_bank_funding_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Overnight Bank Funding Rate (OBFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
            ),
          'secured_overnight_financing_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Secured Overnight Financing Rate (SOFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
            ),
          'sofr_25th_percentile?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '25th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
            ),
          'sofr_75th_percentile?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '75th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
            ),
          'sofr_volume?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Total transaction volume underlying the SOFR calculation, in billions of U.S. dollars; reported on business days.',
            ),
          'tgcr_25th_percentile?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '25th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
            ),
          'tgcr_75th_percentile?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              '75th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
            ),
          'tri_party_general_collateral_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Tri-Party General Collateral Rate (TGCR) as a percentage; published by the Federal Reserve Bank of New York as a repo reference rate and reported on business days.',
            ),
          'tri_party_general_collateral_volume?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Total transaction volume underlying the TGCR calculation, in billions of U.S. dollars; reported on business days.',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFedV1InflationHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'cpi?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Consumer Price Index (CPI) for All Urban Consumers — a standard measure of headline inflation based on a fixed basket of goods and services, not seasonally adjusted.',
            ),
          'cpi_core?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Core Consumer Price Index — the CPI excluding food and energy, used to understand underlying inflation trends without short-term volatility.',
            ),
          'cpi_year_over_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Year-over-year percentage change in the headline CPI — the most commonly cited inflation rate in public discourse and economic policy.',
            ),
          'date?': type('string').describe('Calendar date of the observation (YYYY‑MM‑DD).'),
          'pce?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Personal Consumption Expenditures (PCE) Price Index — a broader measure of inflation used by the Federal Reserve, reflecting actual consumer spending patterns and updated basket weights.',
            ),
          'pce_core?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "Core PCE Price Index — excludes food and energy prices from the PCE index, and is the Fed's preferred measure of underlying inflation.",
            ),
          'pce_spending?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Nominal Personal Consumption Expenditures — total dollar value of consumer spending in the U.S. economy, reported in billions of dollars and not adjusted for inflation.',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFedV1InflationExpectationsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'date?': type('string').describe('Calendar date of the observation (YYYY‑MM‑DD).'),
          'forward_years_5_to_10?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "5-Year, 5-Year Forward Inflation Expectation Rate — the market's expectation of average annual inflation for the 5-year period beginning 5 years from now, based on the spread between forward nominal and real yields.",
            ),
          'market_10_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "10-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 10 years, based on the spread between 10-year nominal Treasury yields and 10-year TIPS yields.",
            ),
          'market_5_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "5-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 5 years, based on the spread between 5-year nominal Treasury yields and 5-year TIPS yields.",
            ),
          'model_10_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The Cleveland Fed’s 10-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            ),
          'model_1_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The Cleveland Fed’s 1-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            ),
          'model_30_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The Cleveland Fed’s 30-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            ),
          'model_5_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The Cleveland Fed’s 5-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFedV1LaborMarketHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'avg_hourly_earnings?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Average hourly earnings of all employees on private nonfarm payrolls in USD (CES0500000003 series from FRED).',
            ),
          'date?': type('string').describe('Calendar date of the observation (YYYY-MM-DD).'),
          'job_openings?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Total nonfarm job openings in thousands (JTSJOL series from FRED).'),
          'labor_force_participation_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Civilian labor force participation rate as a percentage of the civilian noninstitutional population (CIVPART series from FRED).',
            ),
          'unemployment_rate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Civilian unemployment rate as a percentage of the labor force (UNRATE series from FRED).',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFedV1TreasuryYieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'date?': type('string').describe('Calendar date of the yield observation (YYYY-MM-DD).'),
          'yield_10_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_1_month?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 1-Month Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_1_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 1-Year Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_20_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 20-Year Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_2_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_30_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 30-Year Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_3_month?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 3-Month Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_3_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 3-Year Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_5_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 5-Year Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_6_month?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 6-Month Constant Maturity, Quoted on an Investment Basis',
            ),
          'yield_7_year?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Market Yield on U.S. Treasury Securities at 7-Year Constant Maturity, Quoted on an Investment Basis',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getForexV1ExchangesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          id: type('string').describe(
            'Numeric identifier for the forex trading venue or institution.',
          ),
          name: type('string').describe(
            'Full name of the foreign exchange trading venue, platform, or financial institution.',
          ),
          type: type('string').describe(
            "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1AggsTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'resolution?': 'string',
      'window_start?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'window_start.gte?': 'string',
      'window_start.gt?': 'string',
      'window_start.lte?': 'string',
      'window_start.lt?': 'string',
      'sort?': "'window_start.asc' | 'window_start.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe('If present, the URL to the next page of results.'),
      results: type(
        type({
          close: type('number').describe('The last price within the timeframe.'),
          dollar_volume: type('number').describe(
            'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
          ),
          high: type('number').describe('The highest price within the timeframe.'),
          low: type('number').describe('The lowest price within the timeframe.'),
          open: type('number').describe('The opening price within the timeframe.'),
          session_end_date: type('string').describe(
            "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
          ),
          'settlement_price?': type('number').describe(
            'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
          ),
          ticker: type('string').describe('The ticker for the contract.'),
          transactions: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of transactions that occurred within the timeframe.'),
          volume: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of contracts that traded within the timeframe.'),
          window_start: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The timestamp of the beginning of the candlestick’s aggregation window.'),
        }),
      ).array(),
      status: type('string').describe('The status of the response.'),
    })['~standard'],
  },
})

export const getFuturesV1ContractsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'product_code?': 'string',
      'product_code.any_of?': 'string',
      'product_code.gt?': 'string',
      'product_code.gte?': 'string',
      'product_code.lt?': 'string',
      'product_code.lte?': 'string',
      'provider_id?': 'string',
      'provider_product_id?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': "'single' | 'combo'",
      'type.any_of?': "'single' | 'combo'",
      'first_trade_date?': 'string',
      'first_trade_date.gt?': 'string',
      'first_trade_date.gte?': 'string',
      'first_trade_date.lt?': 'string',
      'first_trade_date.lte?': 'string',
      'last_trade_date?': 'string',
      'last_trade_date.gt?': 'string',
      'last_trade_date.gte?': 'string',
      'last_trade_date.lt?': 'string',
      'last_trade_date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          active: type('boolean').describe(
            'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
          ),
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
          ),
          'days_to_maturity?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              "The number of calendar days between the 'date' and the contract's final settlement date.",
            ),
          'first_trade_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The first day on which the contract was tradeable.'),
          'group_code?': type('string').describe(
            'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
          ),
          'last_trade_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The last day on which the contract was tradeable.'),
          'max_order_quantity?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The maximum order quantity.'),
          'min_order_quantity?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The minimum order quantity.'),
          'name?': type('string').describe('The name of this contract.'),
          'product_code?': type('string').describe("The identifier for the contract's product."),
          'provider_id?': type('string').describe(
            'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
          ),
          'provider_product_id?': type('string').describe(
            'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
          ),
          'settlement_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date on which this contract settles.'),
          'settlement_tick_size?': type('number').describe('The tick size for settlement.'),
          'spread_tick_size?': type('number').describe('The tick size for spreads.'),
          'ticker?': type('string').describe('The ticker for the contract.'),
          'trade_tick_size?': type('number').describe('The tick size for trades.'),
          'trading_venue?': type('string').describe(
            'The trading venue (MIC) for the exchange on which this contract trades.',
          ),
          'type?': type('string').describe(
            "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1ExchangesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'acronym?': type('string').describe(
            "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
          ),
          id: type('string').describe(
            'Numeric identifier for the futures exchange or trading venue.',
          ),
          locale: type('string').describe('Geographic location code where the exchange operates.'),
          'mic?': type('string').describe(
            'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
          ),
          name: type('string').describe(
            "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
          ),
          'operating_mic?': type('string').describe(
            'Operating Market Identifier Code for the futures exchange.',
          ),
          type: type('string').describe(
            "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
          ),
          'url?': type('string').describe(
            'Official website URL of the futures exchange organization.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1MarketStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'product_code?': 'string',
      'product_code.any_of?': 'string',
      'product_code.gt?': 'string',
      'product_code.gte?': 'string',
      'product_code.lt?': 'string',
      'product_code.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'market_event?': type('string').describe(
            'The current status of the market for the product.',
          ),
          'name?': type('string').describe('The name of the futures product.'),
          'product_code?': type('string').describe(
            'The product code of the futures contracts for which you want statuses.',
          ),
          'session_end_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The trading date for the current session.'),
          'timestamp?': type('string').describe('The timestamp for the given market event.'),
          'trading_venue?': type('string').describe(
            'The trading venue (MIC) for the exchange on which the corresponding product trades.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1ProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'name.any_of?': 'string',
      'name.gt?': 'string',
      'name.gte?': 'string',
      'name.lt?': 'string',
      'name.lte?': 'string',
      'product_code?': 'string',
      'product_code.any_of?': 'string',
      'product_code.gt?': 'string',
      'product_code.gte?': 'string',
      'product_code.lt?': 'string',
      'product_code.lte?': 'string',
      'provider_id?': 'string',
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'trading_venue?': 'string',
      'trading_venue.any_of?': 'string',
      'trading_venue.gt?': 'string',
      'trading_venue.gte?': 'string',
      'trading_venue.lt?': 'string',
      'trading_venue.lte?': 'string',
      'sector?': type.enumerated(
        'asia',
        'base',
        'biofuels',
        'coal',
        'cross_rates',
        'crude_oil',
        'custom_index',
        'dairy',
        'dj_ubs_ci',
        'electricity',
        'emissions',
        'europe',
        'fertilizer',
        'forestry',
        'grains_and_oilseeds',
        'intl_index',
        'liq_nat_gas_lng',
        'livestock',
        'long_term_gov',
        'long_term_non_gov',
        'majors',
        'minors',
        'nat_gas',
        'nat_gas_liq_petro',
        'precious',
        'refined_products',
        's_and_p_gsci',
        'sel_sector_index',
        'short_term_gov',
        'short_term_non_gov',
        'softs',
        'us',
        'us_index',
        'wet_bulk',
      ),
      'sector.any_of?': type.enumerated(
        'asia',
        'base',
        'biofuels',
        'coal',
        'cross_rates',
        'crude_oil',
        'custom_index',
        'dairy',
        'dj_ubs_ci',
        'electricity',
        'emissions',
        'europe',
        'fertilizer',
        'forestry',
        'grains_and_oilseeds',
        'intl_index',
        'liq_nat_gas_lng',
        'livestock',
        'long_term_gov',
        'long_term_non_gov',
        'majors',
        'minors',
        'nat_gas',
        'nat_gas_liq_petro',
        'precious',
        'refined_products',
        's_and_p_gsci',
        'sel_sector_index',
        'short_term_gov',
        'short_term_non_gov',
        'softs',
        'us',
        'us_index',
        'wet_bulk',
      ),
      'sub_sector?': type.enumerated(
        'asian',
        'canadian',
        'cat',
        'cooling_degree_days',
        'ercot',
        'european',
        'gulf',
        'heating_degree_days',
        'iso_ne',
        'large_cap_index',
        'mid_cap_index',
        'miso',
        'north_american',
        'nyiso',
        'pjm',
        'small_cap_index',
        'west',
        'western_power',
      ),
      'sub_sector.any_of?': type.enumerated(
        'asian',
        'canadian',
        'cat',
        'cooling_degree_days',
        'ercot',
        'european',
        'gulf',
        'heating_degree_days',
        'iso_ne',
        'large_cap_index',
        'mid_cap_index',
        'miso',
        'north_american',
        'nyiso',
        'pjm',
        'small_cap_index',
        'west',
        'western_power',
      ),
      'asset_class?': "'alt_investment' | 'commodity' | 'financials'",
      'asset_class.any_of?': "'alt_investment' | 'commodity' | 'financials'",
      'asset_sub_class?':
        "'agricultural' | 'commodity_index' | 'energy' | 'equity' | 'foreign_exchange' | 'freight' | 'housing' | 'interest_rate' | 'metals' | 'weather'",
      'asset_sub_class.any_of?':
        "'agricultural' | 'commodity_index' | 'energy' | 'equity' | 'foreign_exchange' | 'freight' | 'housing' | 'interest_rate' | 'metals' | 'weather'",
      'type?': "'single' | 'combo'",
      'type.any_of?': "'single' | 'combo'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'asset_class?': type('string').describe('The asset class to which the product belongs.'),
          'asset_sub_class?': type('string').describe(
            'The asset sub-class to which the product belongs.',
          ),
          'clearing_symbol?': type('string').describe(
            "The clearing symbol assigned to this product by the exchange's clearing house.",
          ),
          'clearing_venue?': type('string').describe(
            "The exchange identifier for the clearing house that clears this product's contracts.",
          ),
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
          ),
          'last_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time at which this product was last updated.'),
          'name?': type('string').describe('The full name of the product.'),
          'price_quotation?': type('string').describe('The quoted price for this product.'),
          'product_code?': type('string').describe('The identifier for the product.'),
          'provider_id?': type('string').describe(
            'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
          ),
          'sector?': type('string').describe('The sector to which the product belongs.'),
          'settlement_currency_code?': type('string').describe(
            'The currency in which this product settles.',
          ),
          'settlement_method?': type('string').describe(
            'The method of settlement for this product (Financially Settled or Deliverable).',
          ),
          'settlement_type?': type('string').describe('The type of settlement for this product.'),
          'strategy_type?': type('string').describe(
            'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
          ),
          'sub_sector?': type('string').describe('The sub-sector to which the product belongs.'),
          'trade_currency_code?': type('string').describe(
            "The currency in which this product's contracts trade.",
          ),
          'trading_venue?': type('string').describe(
            "The trading venue (MIC) for the exchange on which this product's contracts trade.",
          ),
          'type?': type('string').describe(
            "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
          ),
          'unit_of_measure?': type('string').describe('The unit of measure for this product.'),
          'unit_of_measure_qty?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The quantity of the unit of measure for this product.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1QuotesTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.lt?': 'string',
      'timestamp.lte?': 'string',
      'session_end_date?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'ask_price?': type('number').describe(
            'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
          ),
          'ask_size?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'The quote size represents the number of futures contracts available at the given ask price.',
          ),
          'ask_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The time when the ask price was submitted to the exchange.'),
          'bid_price?': type('number').describe(
            'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
          ),
          'bid_size?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'The quote size represents the number of futures contracts available at the given bid price.',
          ),
          'bid_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The time when the bid price was submitted to the exchange.'),
          channel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The CME multicast channel this event was sourced from.',
          ),
          report_sequence: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The reporting sequence number.'),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The unique sequence number assigned to this quote by the exchange.'),
          'session_end_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
          ),
          ticker: type('string').describe(
            'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
          ),
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The time when the quote was generated at the exchange to nanosecond precision.',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1SchedulesHandler = defineHandler({
  query: {
    '~standard': type({
      'product_code?': 'string',
      'product_code.any_of?': 'string',
      'product_code.gt?': 'string',
      'product_code.gte?': 'string',
      'product_code.lt?': 'string',
      'product_code.lte?': 'string',
      'session_end_date?': 'string',
      'session_end_date.gt?': 'string',
      'session_end_date.gte?': 'string',
      'session_end_date.lt?': 'string',
      'session_end_date.lte?': 'string',
      'trading_venue?': 'string',
      'trading_venue.any_of?': 'string',
      'trading_venue.gt?': 'string',
      'trading_venue.gte?': 'string',
      'trading_venue.lt?': 'string',
      'trading_venue.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'event?': type('string').describe('The type of session on the given trading date.'),
          'product_code?': type('string').describe('The product code of the futures contract.'),
          'product_name?': type('string').describe(
            'The name of the futures product to which this schedule applies.',
          ),
          'session_end_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp for the given market event.'),
          'trading_venue?': type('string').describe(
            "The trading venue (MIC) for the exchange on which this schedule's product trades.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1SnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'product_code?': 'string',
      'product_code.any_of?': 'string',
      'product_code.gt?': 'string',
      'product_code.gte?': 'string',
      'product_code.lt?': 'string',
      'product_code.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          details: type({
            'product_code?': 'string',
            'settlement_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The day that this contract is settled.'),
            'ticker?': 'string',
          }),
          'last_minute?': type({
            'close?': type('number').describe('The price at the end of the minute bar.'),
            'high?': type('number').describe('The highest price reached in the minute bar.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The timestamp indicating the most recent update to the minute bar.'),
            'low?': type('number').describe('The lowest price reached in the minute bar.'),
            'open?': type('number').describe('The opening price at the start of the minute bar.'),
            'timeframe?': type('string').describe(
              'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
            ),
            'volume?': type('number').describe('The number of contracts traded in the minute bar.'),
          }),
          'last_quote?': type({
            'ask?': type('number').describe('The lowest price a seller is willing to accept.'),
            'ask_size?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The number of contracts available at the ask price.'),
            'ask_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The time when the best ask price was last updated.'),
            'bid?': type('number').describe('The highest price a buyer is willing to pay.'),
            'bid_size?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The number of contracts available at the bid price.'),
            'bid_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The time when the best bid price was last updated.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The time when the quote was generated at the exchange to nanosecond precision.',
              ),
            'timeframe?': type('string').describe(
              'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
            ),
          }),
          'last_trade?': type({
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The time when the trade was generated at the exchange to nanosecond precision.',
              ),
            'price?': type('number').describe(
              'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
            ),
            'size?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total number of contracts exchanged between buyers and sellers on a given trade.',
              ),
            'timeframe?': type('string').describe(
              'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
            ),
          }),
          'session?': type({
            'change?': type('number').describe('The change in price during this session.'),
            'change_percent?': type('number').describe(
              'The percentage change in price during this session.',
            ),
            'close?': type('number').describe('The price at the end of the session.'),
            'high?': type('number').describe('The highest price reached in the session.'),
            'low?': type('number').describe('The lowest price reached in the session.'),
            'open?': type('number').describe('The opening price at the start of the session.'),
            'previous_settlement?': type('number').describe(
              'The settlement price of the previous session.',
            ),
            'settlement_price?': type('number').describe(
              'The final settlement price at the end of the session.',
            ),
            'volume?': type('number').describe('The number of contracts traded in the session.'),
          }),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getFuturesV1TradesTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.lt?': 'string',
      'timestamp.lte?': 'string',
      'session_end_date?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          channel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The CME multicast channel this event was sourced from.',
          ),
          'price?': type('number').describe(
            'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
          ),
          report_sequence: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The reporting sequence number.'),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The unique sequence number assigned to this trade.'),
          'session_end_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
          ),
          'size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total number of contracts exchanged between buyers and sellers on a given trade.',
            ),
          ticker: type('string').describe(
            'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
          ),
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The time when the trade was generated at the exchange to nanosecond precision.',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1AdminMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.lt?': 'string',
      'timestamp.lte?': 'string',
      'exchange?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          exchange: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The exchange ID. See Exchanges mapping for details.',
          ),
          id: type('string').describe(
            'The unique identifier for this admin message, composed of the SIP timestamp and the sequence number.',
          ),
          message: type('string').describe(
            'The administrative message text as distributed by OPRA.',
          ),
          'retransmission?': type('boolean').describe(
            'True if this record was retransmitted. Omitted when false.',
          ),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which admin events happened. These are increasing and unique, but will not always be sequential.',
            ),
          timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The SIP timestamp in Unix nanoseconds.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1AnalyticsHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'underlying_ticker?': 'string',
      'underlying_ticker.any_of?': 'string',
      'expiration_date?': 'string',
      'contract_type?': "'call' | 'put'",
      'contract_type.any_of?': "'call' | 'put'",
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'ask?': type('number').describe('NBBO ask 15 minutes before the close'),
          'bid?': type('number').describe('NBBO bid 15 minutes before the close'),
          contract_type: type('string').describe('call or put'),
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The trading date the values reflect'),
          'delta?': type('number').describe('Change in option price per $1 move in the underlying'),
          dividend_yield: type('number').describe(
            'The most recent regular dividend by ex-date times its yearly frequency, divided by underlying_price, as a decimal. 0 if none',
          ),
          exercise_style: type('string').describe('american or european'),
          expiration_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Contract expiration date'),
          'gamma?': type('number').describe('Change in delta per $1 move in the underlying'),
          'implied_volatility?': type('number').describe(
            'Annualized implied volatility solved against option_price, as a decimal (0.48 means 48%). Null when the solver cannot produce a value',
          ),
          model: type('string').describe('Pricing model: binomial'),
          'open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              "Open interest as published the morning of date, for the prior trading day's close",
            ),
          'option_price?': type('number').describe(
            'The option price the solver used: the NBBO midpoint 15 minutes before the close',
          ),
          'quote_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Nanosecond timestamp of the NBBO used'),
          'rho?': type('number').describe(
            'Change in option price per 1 percentage point move in the risk-free rate',
          ),
          'risk_free_rate?': type('number').describe(
            "Annualized Treasury yield at the option's maturity, interpolated on the curve published before date, as a decimal",
          ),
          'root?': type('string').describe('Option root symbol'),
          strike_price: type('number').describe('Contract strike price'),
          'theta?': type('number').describe('Change in option price per calendar day'),
          ticker: type('string').describe(
            'Options contract ticker in Massive format (e.g. O:AMD261121C00220000)',
          ),
          'underlying_price?': type('number').describe(
            'Underlying price used by the solver: the last SIP trade, or the last published index value, at or before 15 minutes before the close',
          ),
          'underlying_ticker?': type('string').describe('Underlying symbol'),
          'underlying_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Nanosecond timestamp of the underlying price used'),
          'vega?': type('number').describe(
            'Change in option price per 1 point move in implied volatility',
          ),
          volume: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contracts traded on date'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1AnalyticsExpirationHandler = defineHandler({
  query: {
    '~standard': type({
      'underlying_ticker?': 'string',
      'underlying_ticker.any_of?': 'string',
      'expiration_date?': 'string',
      'expiration_date.gt?': 'string',
      'expiration_date.gte?': 'string',
      'expiration_date.lt?': 'string',
      'expiration_date.lte?': 'string',
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
          ),
          'delta_exposure?': type('number').describe(
            'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
          ),
          'excluded_open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
            ),
          'expiration_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The expiration date of the contracts (formatted as YYYY-MM-DD).'),
          'gamma_exposure?': type('number').describe(
            'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
          ),
          'gamma_exposure_calls?': type('number').describe(
            'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
          ),
          'gamma_exposure_puts?': type('number').describe(
            'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
          ),
          'max_pain?': type('number').describe(
            'The strike price at which the open contracts of this expiration date have the smallest total value if the underlying asset settles there. Every strike price of the expiration date is a candidate. If strike prices tie, the lower one. Null if the expiration date has no open interest.',
          ),
          'open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_calls?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_puts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_with_greeks?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
            ),
          'underlying_price?': type('number').describe(
            'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract of the expiration date has Greeks.',
          ),
          'underlying_ticker?': type('string').describe(
            'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1AnalyticsStrikeHandler = defineHandler({
  query: {
    '~standard': type({
      'underlying_ticker?': 'string',
      'underlying_ticker.any_of?': 'string',
      'strike_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
          ),
          'delta_exposure?': type('number').describe(
            'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
          ),
          'excluded_open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
            ),
          'gamma_exposure?': type('number').describe(
            'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
          ),
          'gamma_exposure_calls?': type('number').describe(
            'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
          ),
          'gamma_exposure_puts?': type('number').describe(
            'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
          ),
          'open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_calls?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_puts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_with_greeks?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
            ),
          'strike_price?': type('number').describe(
            'The strike price. The values sum the contracts of all expiration dates at this strike price.',
          ),
          'underlying_price?': type('number').describe(
            'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract at this strike price has Greeks.',
          ),
          'underlying_ticker?': type('string').describe(
            'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1AnalyticsUnderlyingHandler = defineHandler({
  query: {
    '~standard': type({
      'underlying_ticker?': 'string',
      'underlying_ticker.any_of?': 'string',
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'call_wall?': type('number').describe(
            'The strike price at or above underlying_price with the largest call gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no call contract at or above underlying_price has gamma exposure.',
          ),
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
          ),
          'delta_exposure?': type('number').describe(
            'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
          ),
          'excluded_open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
            ),
          'gamma_exposure?': type('number').describe(
            'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
          ),
          'gamma_exposure_calls?': type('number').describe(
            'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
          ),
          'gamma_exposure_puts?': type('number').describe(
            'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
          ),
          'gamma_flip?': type('number').describe(
            'The price where the running sum of net gamma exposure changes sign. The sum runs over the strike prices from the lowest up, and the price is interpolated linearly between the two adjacent strike prices. If the sum changes sign more than once, the crossing nearest underlying_price. Strike prices without gamma exposure are skipped. Null if the sum does not change sign.',
          ),
          'open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_calls?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_puts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
            ),
          'open_interest_with_greeks?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
            ),
          'put_call_ratio?': type('number').describe(
            'open_interest_puts divided by open_interest_calls. Null if there is no call open interest.',
          ),
          'put_wall?': type('number').describe(
            'The strike price at or below underlying_price with the most negative put gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no put contract at or below underlying_price has gamma exposure.',
          ),
          'underlying_price?': type('number').describe(
            'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract has Greeks.',
          ),
          'underlying_ticker?': type('string').describe(
            'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1ExchangesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'acronym?': type('string').describe(
            "Exchange acronym or short name (e.g., 'ISE', 'GEMX') - may be null for some venues.",
          ),
          id: type('string').describe(
            'Numeric identifier for the options trading venue or exchange.',
          ),
          locale: type('string').describe('Geographic location code.'),
          'mic?': type('string').describe(
            'Market Identifier Code (MIC) - ISO 10383 standard four-character code identifying the specific options market.',
          ),
          name: type('string').describe(
            'Full official name of the options exchange or trading venue.',
          ),
          'operating_mic?': type('string').describe(
            'Operating Market Identifier Code - identifies the parent organization or operating entity.',
          ),
          'participant_id?': type('string').describe(
            'Single-character participant identifier used in consolidator market data feeds and options trade reporting.',
          ),
          type: type('string').describe(
            "Type of venue: 'exchange' for options exchanges, 'SIP' for Securities Information Processors like OPRA (Options Price Reporting Authority).",
          ),
          'url?': type('string').describe(
            'Official website URL of the organization operating the options exchange.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1OpenInterestHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'root?': 'string',
      'root.any_of?': 'string',
      'root.gt?': 'string',
      'root.gte?': 'string',
      'root.lt?': 'string',
      'root.lte?': 'string',
      'contract_type?': "'call' | 'put'",
      'contract_type.any_of?': "'call' | 'put'",
      'expiration_date?': 'string',
      'expiration_date.gt?': 'string',
      'expiration_date.gte?': 'string',
      'expiration_date.lt?': 'string',
      'expiration_date.lte?': 'string',
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'contract_type?': type('string').describe(
            'The contract type. Possible values: call, put.',
          ),
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The trading date the open interest applies to (formatted as YYYY-MM-DD).'),
          'expiration_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date the contract expires (formatted as YYYY-MM-DD).'),
          'open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The number of outstanding contracts that have not been closed or exercised, as of the last open interest update of the day.',
            ),
          'root?': type('string').describe(
            'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
          ),
          'strike_price?': type('number').describe('The strike price of the contract.'),
          ticker: type('string').describe(
            'The options ticker symbol (e.g., O:SPY260123C00687000).',
          ),
          'underlying_ticker?': type('string').describe(
            "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1OpenInterestUnderlyingHandler = defineHandler({
  query: {
    '~standard': type({
      'underlying_ticker?': 'string',
      'underlying_ticker.any_of?': 'string',
      'underlying_ticker.gt?': 'string',
      'underlying_ticker.gte?': 'string',
      'underlying_ticker.lt?': 'string',
      'underlying_ticker.lte?': 'string',
      'date?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The trading date the open interest applies to (formatted as YYYY-MM-DD).'),
          'open_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Total open interest across every contract on the underlying.'),
          open_interest_calls: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Total open interest across the underlying's call contracts."),
          open_interest_puts: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Total open interest across the underlying's put contracts."),
          'underlying_ticker?': type('string').describe(
            'The ticker of the underlying (e.g., SPX). Totals cover every root on the underlying, so weekly roots (SPXW) and roots adjusted after a corporate action (AMCR1) are included.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV1UnusualTradesHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'sip_timestamp?': 'string',
      'sip_timestamp.gt?': 'string',
      'sip_timestamp.gte?': 'string',
      'sip_timestamp.lt?': 'string',
      'sip_timestamp.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'conditions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .describe(
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            ),
          'exchange?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          'flags?': type('string[]').describe(
            'The unusual-activity cases the trade meets, as a list. Values: block_premium (notional premium of $100,000 or more), block_size (1,000 contracts or more), iso (intermarket sweep, condition 219). A trade that meets several cases carries every matching flag.',
          ),
          'price?': type('number').describe(
            'The price of the trade. This is the actual dollar value per whole contract of this trade.',
          ),
          'root?': type('string').describe(
            'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
          ),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
            ),
          sip_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            ),
          'size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The size of a trade (also known as volume), in contracts.'),
          ticker: type('string').describe(
            'The options ticker symbol (e.g., O:SPY260123C00687000).',
          ),
          'underlying_ticker?': type('string').describe(
            "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV3QuotesTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.lt?': 'string',
      'timestamp.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          ask_exchange: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The exchange ID reporting the ask side of the quote.'),
          ask_price: type('number').describe('The ask price.'),
          ask_size: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The size available at the ask price.'),
          bid_exchange: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The exchange ID reporting the bid side of the quote.'),
          bid_price: type('number').describe('The bid price.'),
          bid_size: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The size available at the bid price.'),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
            ),
          'sip_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
            ),
          ticker: type('string').describe(
            'The options ticker symbol (e.g., O:SPY260123C00687000).',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getOptionsV3TradesTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.lt?': 'string',
      'timestamp.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'conditions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .describe(
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            ),
          exchange: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The exchange ID.',
          ),
          'participant_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
            ),
          price: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole contract of this trade.',
          ),
          'sequence_number?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
            ),
          'sip_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            ),
          size: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The size of a trade (also known as volume).'),
          ticker: type('string').describe(
            'The options ticker symbol (e.g., O:SPY260123C00687000).',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksDevTradesTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sip_timestamp?': 'string',
      'sip_timestamp.gt?': 'string',
      'sip_timestamp.gte?': 'string',
      'sip_timestamp.lt?': 'string',
      'sip_timestamp.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'conditions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .describe(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          'correction?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The trade correction indicator.'),
          'exchange?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          'id?': type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          ),
          'participant_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
            ),
          price: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
            ),
          sip_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            ),
          size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The size of a trade (also known as volume).',
          ),
          size_fraction: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fractional size of a trade (also known as volume).'),
          'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
          ticker: type('string').describe('The ticker symbol.'),
          'trf_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The ID for the Trade Reporting Facility where the trade took place.',
          ),
          'trf_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
            ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilings10KVXSectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'section?': "'business' | 'risk_factors'",
      'section.any_of?': "'business' | 'risk_factors'",
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'period_end?': 'string',
      'period_end.gt?': 'string',
      'period_end.gte?': 'string',
      'period_end.lt?': 'string',
      'period_end.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe('SEC URL source for the full filing.'),
          'period_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Period end date that the filing relates to (formatted as YYYY-MM-DD).'),
          'section?': type('string').describe(
            "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
          ),
          'text?': type('string').describe(
            'Full raw text content of the section, including headers and formatting.',
          ),
          'ticker?': type('string').describe('Stock ticker symbol for the company.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilings10KVX0SectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'section?': "'business' | 'risk_factors'",
      'section.any_of?': "'business' | 'risk_factors'",
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'period_end?': 'string',
      'period_end.gt?': 'string',
      'period_end.gte?': 'string',
      'period_end.lt?': 'string',
      'period_end.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe('SEC URL source for the full filing.'),
          'period_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Period end date that the filing relates to (formatted as YYYY-MM-DD).'),
          'section?': type('string').describe(
            "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
          ),
          'text?': type('string').describe(
            'Full raw text content of the section, including headers and formatting.',
          ),
          'ticker?': type('string').describe('Stock ticker symbol for the company.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilings8KVXDisclosuresHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'filing_date?': 'string',
      'filing_date.any_of?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'tertiary_category?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accession_number?': type('string').describe(
            "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
          ),
          'cik?': type('string').describe(
            'SEC Central Index Key of the filer (10 digits, zero-padded).',
          ),
          'filing_date?': type('string').describe(
            'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          ),
          'filing_url?': type('string').describe(
            'Direct URL to the full submission text file for the filing on SEC EDGAR.',
          ),
          'primary_category?': type('string').describe(
            "Top-level disclosure category (e.g., 'financial_results'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
          ),
          'secondary_category?': type('string').describe(
            "Mid-level disclosure category (e.g., 'earnings_announcement'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
          ),
          'supporting_text?': type('string').describe(
            'A verbatim excerpt from the filing text supporting the assigned categories.',
          ),
          'tertiary_category?': type('string').describe(
            "Most specific disclosure category (e.g., 'quarterly_results'). Filtering on this column must use an exact match. See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
          ),
          'tickers?': type('string[]').describe(
            'A list of ticker symbols for the filing company. Multiple symbols may indicate different share classes; empty if no ticker is currently mapped to the filer.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilings8KVXTextHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'form_type?': 'string',
      'form_type.any_of?': 'string',
      'form_type.gt?': 'string',
      'form_type.gte?': 'string',
      'form_type.lt?': 'string',
      'form_type.lte?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accession_number?': type('string').describe(
            "SEC accession number uniquely identifying the filing (e.g., '0000004962-25-000002').",
          ),
          'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe('SEC URL source for the full filing.'),
          'form_type?': type('string').describe(
            "SEC form type (e.g., '8-K', '8-K/A' for amendments).",
          ),
          'items_text?': type('string').describe(
            'Parsed text content from the 8-K filing, including item numbers and descriptions.',
          ),
          'ticker?': type('string').describe('Stock ticker symbol for the company.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilingsVX13FHandler = defineHandler({
  query: {
    '~standard': type({
      'filer_cik?': 'string',
      'filer_cik.any_of?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accession_number?': type('string').describe(
            "Unique SEC accession number for the filing (e.g., '0000950123-24-011775').",
          ),
          'cusip?': type('string').describe('The CUSIP identifier for the held security.'),
          'file_number?': type('string').describe(
            'The 13F-specific file number assigned to the filer.',
          ),
          'filer_cik?': type('string').describe(
            'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
          ),
          'filer_name?': type('string').describe(
            "Name of the institutional investment manager filing the report, as reported on the filing's cover page. Null for older text-format filings (before mid-2013), which do not report it in a structured field.",
          ),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe(
            'Direct URL to the filing on the SEC EDGAR website.',
          ),
          'film_number?': type('string').describe('SEC EDGAR film number for the filing.'),
          'form_type?': type('string').describe(
            "SEC form type (e.g., '13F-HR' for holdings report, '13F-HR/A' for amended report).",
          ),
          'investment_discretion?': type('string').describe(
            'Type of investment discretion. Possible values: SOLE, SHARED, DFND (defined).',
          ),
          'issuer_name?': type('string').describe('Name of the company whose securities are held.'),
          'market_value?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Market value of the holding in USD.'),
          'other_managers?': type('string[]').describe(
            'List of names of other manager(s) sharing investment discretion over the reported holdings, if applicable.',
          ),
          'period?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The quarter end date that the filing covers (formatted as YYYY-MM-DD).'),
          'put_call?': type('string').describe(
            'Indicates if the holding is a put or call option. Possible values: PUT, CALL, or empty for common stock.',
          ),
          'shares_or_principal_amount?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of shares or principal amount held.'),
          'shares_or_principal_type?': type('string').describe(
            'Type of amount reported. Possible values: SH (shares), PRN (principal amount).',
          ),
          'title_of_class?': type('string').describe(
            "Description of the class of securities held (e.g., 'COM', 'CL A').",
          ),
          'voting_authority_none?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of shares with no voting authority.'),
          'voting_authority_shared?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of shares with shared voting authority.'),
          'voting_authority_sole?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of shares with sole voting authority.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilingsVXForm3Handler = defineHandler({
  query: {
    '~standard': type({
      'issuer_cik?': 'string',
      'issuer_cik.any_of?': 'string',
      'owner_cik?': 'string',
      'owner_cik.any_of?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'form_type?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accession_number?': type('string').describe(
            "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
          ),
          'aff_10b5_one?': type('boolean').describe(
            'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
          ),
          'date_of_original_submission?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Date of the original filing submission for amendment filings (3/A). Null for initial filings (formatted as YYYY-MM-DD).',
          ),
          'direct_or_indirect?': type('string').describe(
            "Whether ownership is direct ('D') or indirect ('I').",
          ),
          'exercise_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
          'exercise_price?': type('number').describe(
            'Exercise or conversion price of derivative securities in USD.',
          ),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe(
            'Direct URL to the filing on the SEC EDGAR website.',
          ),
          'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
            .array()
            .describe(
              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
            ),
          'form_type?': type('string').describe(
            "SEC form type ('3' for initial filing, '3/A' for amendments).",
          ),
          'is_director?': type('boolean').describe(
            'Whether the reporting owner is a director of the issuer.',
          ),
          'is_officer?': type('boolean').describe(
            'Whether the reporting owner is an officer of the issuer.',
          ),
          'is_other?': type('boolean').describe(
            'Whether the reporting owner has another relationship with the issuer.',
          ),
          'is_ten_percent_owner?': type('boolean').describe(
            'Whether the reporting owner holds 10% or more of a class of equity securities.',
          ),
          'issuer_cik?': type('string').describe(
            'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          ),
          'issuer_name?': type('string').describe(
            'Name of the issuer company as reported in the filing.',
          ),
          'nature_of_ownership?': type('string').describe(
            "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
          ),
          'not_subject_to_section_16?': type('boolean').describe(
            'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
          ),
          'officer_title?': type('string').describe(
            'Title of the officer, if the reporting owner is an officer.',
          ),
          'owner_cik?': type('string').describe(
            'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
          ),
          'owner_name?': type('string').describe(
            'Name of the reporting owner (individual or entity).',
          ),
          'period_of_report?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
          'remarks?': type('string').describe('Additional remarks included in the filing.'),
          'security_title?': type('string').describe(
            "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
          ),
          'security_type?': type('string').describe(
            "Type of security ('non-derivative' or 'derivative').",
          ),
          'shares_owned?': type('number').describe('Number of shares beneficially owned.'),
          'tickers?': type('string[]').describe(
            'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
          ),
          'underlying_security_shares?': type('number').describe(
            'Number of underlying shares for derivative holdings.',
          ),
          'underlying_security_title?': type('string').describe(
            'Title of the underlying security for derivative holdings.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilingsVXForm4Handler = defineHandler({
  query: {
    '~standard': type({
      'issuer_cik?': 'string',
      'issuer_cik.any_of?': 'string',
      'owner_cik?': 'string',
      'owner_cik.any_of?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'form_type?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'transaction_code?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accession_number?': type('string').describe(
            "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
          ),
          'aff_10b5_one?': type('boolean').describe(
            'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
          ),
          'date_of_original_submission?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Date of the original filing submission for amendment filings (4/A). Null for standard filings (formatted as YYYY-MM-DD).',
          ),
          'deemed_execution_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
          ),
          'direct_or_indirect?': type('string').describe(
            "Whether ownership is direct ('D') or indirect ('I').",
          ),
          'equity_swap_involved?': type('boolean').describe(
            'Whether an equity swap was involved in the transaction.',
          ),
          'exercise_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
          'exercise_price?': type('number').describe(
            'Exercise or conversion price of derivative securities in USD.',
          ),
          'expiration_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Expiration date for derivative securities (formatted as YYYY-MM-DD).'),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe(
            'Direct URL to the filing on the SEC EDGAR website.',
          ),
          'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
            .array()
            .describe(
              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
            ),
          'form_type?': type('string').describe(
            "SEC form type ('4' for standard filing, '4/A' for amendments).",
          ),
          'is_director?': type('boolean').describe(
            'Whether the reporting owner is a director of the issuer.',
          ),
          'is_officer?': type('boolean').describe(
            'Whether the reporting owner is an officer of the issuer.',
          ),
          'is_other?': type('boolean').describe(
            'Whether the reporting owner has another relationship with the issuer.',
          ),
          'is_ten_percent_owner?': type('boolean').describe(
            'Whether the reporting owner holds 10% or more of a class of equity securities.',
          ),
          'issuer_cik?': type('string').describe(
            'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          ),
          'issuer_name?': type('string').describe(
            'Name of the issuer company as reported in the filing.',
          ),
          'nature_of_ownership?': type('string').describe(
            "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
          ),
          'not_subject_to_section_16?': type('boolean').describe(
            'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
          ),
          'officer_title?': type('string').describe(
            'Title of the officer, if the reporting owner is an officer.',
          ),
          'owner_cik?': type('string').describe(
            'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
          ),
          'owner_name?': type('string').describe(
            'Name of the reporting owner (individual or entity).',
          ),
          'period_of_report?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
          'record_type?': type('string').describe(
            "Type of record in the filing (e.g., 'transaction', 'holding').",
          ),
          'remarks?': type('string').describe('Additional remarks included in the filing.'),
          'security_title?': type('string').describe(
            "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
          ),
          'security_type?': type('string').describe(
            "Type of security ('non-derivative' or 'derivative').",
          ),
          'shares_owned_following_transaction?': type('number').describe(
            'Total shares beneficially owned after the transaction.',
          ),
          'tickers?': type('string[]').describe(
            'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
          ),
          'transaction_acquired_disposed?': type('string').describe(
            "Whether shares were acquired ('A') or disposed of ('D').",
          ),
          'transaction_code?': type('string').describe(
            "SEC transaction code indicating the type of transaction (e.g., 'P' for purchase, 'S' for sale, 'A' for grant/award, 'M' for exercise/conversion).",
          ),
          'transaction_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the transaction (formatted as YYYY-MM-DD).'),
          'transaction_price_per_share?': type('number').describe(
            'Price per share of the transaction in USD.',
          ),
          'transaction_shares?': type('number').describe(
            'Number of shares involved in the transaction.',
          ),
          'transaction_timeliness?': type('string').describe(
            "Timeliness of the filing: 'O' (on time) or 'L' (late).",
          ),
          'transaction_value?': type('number').describe(
            'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported.',
          ),
          'underlying_security_shares?': type('number').describe(
            'Number of underlying shares for derivative transactions.',
          ),
          'underlying_security_title?': type('string').describe(
            'Title of the underlying security for derivative transactions.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilingsVXForm5Handler = defineHandler({
  query: {
    '~standard': type({
      'issuer_cik?': 'string',
      'issuer_cik.any_of?': 'string',
      'owner_cik?': 'string',
      'owner_cik.any_of?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'form_type?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'transaction_code?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accession_number?': type('string').describe(
            "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
          ),
          'aff_10b5_one?': type('boolean').describe(
            'Whether the filing indicates a transaction made pursuant to a Rule 10b5-1 trading plan. Filing-level; null on filings before the checkbox was introduced (2023).',
          ),
          'date_of_original_submission?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Date of the original filing submission for amendment filings (5/A). Null for standard filings (formatted as YYYY-MM-DD).',
          ),
          'deemed_execution_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
          ),
          'direct_or_indirect?': type('string').describe(
            "Whether ownership is direct ('D') or indirect ('I').",
          ),
          'equity_swap_involved?': type('boolean').describe(
            'Whether an equity swap was involved in the transaction.',
          ),
          'exercise_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
          'exercise_price?': type('number').describe(
            'Exercise or conversion price of derivative securities in USD.',
          ),
          'expiration_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Expiration date for derivative securities (formatted as YYYY-MM-DD).'),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe(
            'Direct URL to the filing on the SEC EDGAR website.',
          ),
          'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
            .array()
            .describe(
              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
            ),
          'form3_holdings_reported?': type('boolean').describe(
            'Whether the filing reports holdings that should have been reported on a Form 3. Filing-level, repeated on every row of the filing. Null if not stated.',
          ),
          'form4_transactions_reported?': type('boolean').describe(
            'Whether the filing reports transactions that should have been reported on a Form 4. Filing-level, repeated on every row of the filing. Null if not stated.',
          ),
          'form_type?': type('string').describe(
            "SEC form type ('5' for standard filing, '5/A' for amendments).",
          ),
          'is_director?': type('boolean').describe(
            'Whether the reporting owner is a director of the issuer.',
          ),
          'is_officer?': type('boolean').describe(
            'Whether the reporting owner is an officer of the issuer.',
          ),
          'is_other?': type('boolean').describe(
            'Whether the reporting owner has another relationship with the issuer.',
          ),
          'is_ten_percent_owner?': type('boolean').describe(
            'Whether the reporting owner holds 10% or more of a class of equity securities.',
          ),
          'issuer_cik?': type('string').describe(
            'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          ),
          'issuer_name?': type('string').describe(
            'Name of the issuer company as reported in the filing.',
          ),
          'nature_of_ownership?': type('string').describe(
            "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
          ),
          'not_subject_to_section_16?': type('boolean').describe(
            'Whether the reporting owner is no longer subject to Section 16 of the Securities Exchange Act.',
          ),
          'officer_title?': type('string').describe(
            'Title of the officer, if the reporting owner is an officer.',
          ),
          'owner_cik?': type('string').describe(
            'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
          ),
          'owner_name?': type('string').describe(
            'Name of the reporting owner (individual or entity).',
          ),
          'period_of_report?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End of the fiscal year the filing covers (formatted as YYYY-MM-DD).'),
          'record_type?': type('string').describe(
            "Type of record in the filing ('transaction' or 'holding').",
          ),
          'remarks?': type('string').describe('Additional remarks included in the filing.'),
          'security_title?': type('string').describe(
            "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
          ),
          'security_type?': type('string').describe(
            "Type of security ('non_derivative' or 'derivative').",
          ),
          'shares_owned_following_transaction?': type('number').describe(
            'Total shares beneficially owned after the transaction, or currently held for holdings.',
          ),
          'tickers?': type('string[]').describe(
            'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
          ),
          'transaction_acquired_disposed?': type('string').describe(
            "Whether shares were acquired ('A') or disposed of ('D').",
          ),
          'transaction_code?': type('string').describe(
            "SEC transaction code indicating the type of transaction (e.g., 'G' for gift, 'J' for other acquisition or disposition, 'A' for grant/award, 'S' for sale). Null for holdings.",
          ),
          'transaction_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.'),
          'transaction_form_type?': type('string').describe(
            "Form the transaction belongs to: '5' for a Form 5 transaction, or '4' for a Form 4 transaction reported late on this Form 5. Null for holdings.",
          ),
          'transaction_price_per_share?': type('number').describe(
            'Price per share of the transaction in USD.',
          ),
          'transaction_shares?': type('number').describe(
            'Number of shares involved in the transaction.',
          ),
          'transaction_timeliness?': type('string').describe(
            "Timeliness of the transaction: 'E' (early), 'L' (late), or 'O' (on time, or not stated). Always 'O' for holdings.",
          ),
          'transaction_value?': type('number').describe(
            'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported, and for holdings.',
          ),
          'underlying_security_shares?': type('number').describe(
            'Number of underlying shares for derivative securities.',
          ),
          'underlying_security_title?': type('string').describe(
            'Title of the underlying security for derivative securities.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilingsVXIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'form_type?': 'string',
      'form_type.any_of?': 'string',
      'form_type.gt?': 'string',
      'form_type.gte?': 'string',
      'form_type.lt?': 'string',
      'form_type.lte?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accession_number?': type('string').describe(
            "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
          ),
          'cik?': type('string').describe(
            'SEC Central Index Key (CIK) identifying the filing entity.',
          ),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
          'filing_url?': type('string').describe(
            'Direct URL to the filing on the SEC EDGAR website.',
          ),
          'form_type?': type('string').describe(
            "SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.).",
          ),
          'issuer_name?': type('string').describe(
            'Name of the company or entity that submitted the filing.',
          ),
          'ticker?': type('string').describe(
            'Stock ticker symbol for the filing entity, if available.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFilingsVXRiskFactorsHandler = defineHandler({
  query: {
    '~standard': type({
      'filing_date?': 'string',
      'filing_date.any_of?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
          'filing_date?': type('string').describe(
            'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          ),
          'primary_category?': type('string').describe('Top-level risk category'),
          'secondary_category?': type('string').describe('Mid-level risk category'),
          'supporting_text?': type('string').describe('Snippet of text to support the given label'),
          'tertiary_category?': type('string').describe('Most specific risk classification'),
          'ticker?': type('string').describe('Stock ticker symbol for the company.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFinancialsV1BalanceSheetsHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'period_end?': 'string',
      'period_end.gt?': 'string',
      'period_end.gte?': 'string',
      'period_end.lt?': 'string',
      'period_end.lte?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'fiscal_year?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timeframe?': 'string',
      'timeframe.any_of?': 'string',
      'timeframe.gt?': 'string',
      'timeframe.gte?': 'string',
      'timeframe.lt?': 'string',
      'timeframe.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'accounts_payable?': type('number').describe(
            'Amounts owed to suppliers and vendors for goods and services purchased on credit.',
          ),
          'accrued_and_other_current_liabilities?': type('number').describe(
            'Current liabilities not classified elsewhere, including accrued expenses, taxes payable, and other obligations due within one year.',
          ),
          'accumulated_other_comprehensive_income?': type('number').describe(
            'Cumulative gains and losses that bypass the income statement, including foreign currency translation adjustments and unrealized gains/losses on securities.',
          ),
          'additional_paid_in_capital?': type('number').describe(
            'Amount received from shareholders in excess of the par or stated value of shares issued.',
          ),
          'cash_and_equivalents?': type('number').describe(
            'Cash on hand and short-term, highly liquid investments that are readily convertible to known amounts of cash.',
          ),
          'cik?': type('string').describe(
            "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company's CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
          ),
          'commitments_and_contingencies?': type('number').describe(
            'Disclosed amount related to contractual commitments and potential liabilities that may arise from uncertain future events.',
          ),
          'common_stock?': type('number').describe(
            'Par or stated value of common shares outstanding representing basic ownership in the company.',
          ),
          'debt_current?': type('number').describe(
            'Short-term borrowings and the current portion of long-term debt due within one year.',
          ),
          'deferred_revenue_current?': type('number').describe(
            'Customer payments received in advance for goods or services to be delivered within one year.',
          ),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
          ),
          'fiscal_quarter?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
          'fiscal_year?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal year for the reporting period.'),
          'goodwill?': type('number').describe(
            'Intangible asset representing the excess of purchase price over fair value of net assets acquired in business combinations.',
          ),
          'intangible_assets_net?': type('number').describe(
            'Intangible assets other than goodwill, including patents, trademarks, and customer relationships, net of accumulated amortization.',
          ),
          'inventories?': type('number').describe(
            'Raw materials, work-in-process, and finished goods held for sale in the ordinary course of business.',
          ),
          'long_term_debt_and_capital_lease_obligations?': type('number').describe(
            'Long-term borrowings and capital lease obligations with maturities greater than one year.',
          ),
          'noncontrolling_interest?': type('number').describe(
            "Equity in consolidated subsidiaries not owned by the parent company, representing minority shareholders' ownership.",
          ),
          'other_assets?': type('number').describe(
            'Non-current assets not classified elsewhere, including long-term investments, deferred tax assets, and other long-term assets.',
          ),
          'other_current_assets?': type('number').describe(
            'Current assets not classified elsewhere, including prepaid expenses, taxes receivable, and other assets expected to be converted to cash within one year.',
          ),
          'other_equity?': type('number').describe(
            "Equity components not classified elsewhere in shareholders' equity.",
          ),
          'other_noncurrent_liabilities?': type('number').describe(
            'Non-current liabilities not classified elsewhere, including deferred tax liabilities, pension obligations, and other long-term liabilities.',
          ),
          'period_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The last date of the reporting period, representing the specific point in time when the balance sheet snapshot was taken.',
          ),
          'preferred_stock?': type('number').describe(
            'Par or stated value of preferred shares outstanding with preferential rights over common stock.',
          ),
          'property_plant_equipment_net?': type('number').describe(
            'Tangible fixed assets used in operations, reported net of accumulated depreciation.',
          ),
          'receivables?': type('number').describe(
            'Amounts owed to the company by customers and other parties, primarily accounts receivable, net of allowances for doubtful accounts.',
          ),
          'retained_earnings_deficit?': type('number').describe(
            'Cumulative net income earned by the company less dividends paid to shareholders since inception.',
          ),
          'short_term_investments?': type('number').describe(
            'Marketable securities and other investments with maturities of one year or less that are not classified as cash equivalents.',
          ),
          'tickers?': type('string[]').describe(
            'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
          ),
          timeframe: type('string').describe(
            'The reporting period type. Possible values include: quarterly, annual.',
          ),
          'total_assets?': type('number').describe(
            'Sum of all current and non-current assets representing everything the company owns or controls.',
          ),
          'total_current_assets?': type('number').describe(
            'Sum of all current assets expected to be converted to cash, sold, or consumed within one year.',
          ),
          'total_current_liabilities?': type('number').describe(
            'Sum of all liabilities expected to be settled within one year.',
          ),
          'total_equity?': type('number').describe(
            "Sum of all equity components representing shareholders' total ownership interest in the company.",
          ),
          'total_equity_attributable_to_parent?': type('number').describe(
            "Total shareholders' equity attributable to the parent company, excluding noncontrolling interests.",
          ),
          'total_liabilities?': type('number').describe(
            'Sum of all current and non-current liabilities representing everything the company owes.',
          ),
          'total_liabilities_and_equity?': type('number').describe(
            'Sum of total liabilities and total equity, which should equal total assets per the fundamental accounting equation.',
          ),
          'treasury_stock?': type('number').describe(
            "Cost of the company's own shares that have been repurchased and are held in treasury, typically reported as a negative value.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFinancialsV1CashFlowStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'period_end?': 'string',
      'period_end.gt?': 'string',
      'period_end.gte?': 'string',
      'period_end.lt?': 'string',
      'period_end.lte?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'fiscal_year?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timeframe?': 'string',
      'timeframe.any_of?': 'string',
      'timeframe.gt?': 'string',
      'timeframe.gte?': 'string',
      'timeframe.lt?': 'string',
      'timeframe.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'cash_from_operating_activities_continuing_operations?': type('number').describe(
            'Cash generated from continuing business operations before discontinued operations.',
          ),
          'change_in_cash_and_equivalents?': type('number').describe(
            'Net change in cash and cash equivalents during the period, representing the sum of operating, investing, and financing cash flows plus currency effects.',
          ),
          'change_in_other_operating_assets_and_liabilities_net?': type('number').describe(
            'Net change in working capital components including accounts receivable, inventory, accounts payable, and other operating items.',
          ),
          'cik?': type('string').describe(
            "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
          ),
          'depreciation_depletion_and_amortization?': type('number').describe(
            'Non-cash charges for the reduction in value of tangible and intangible assets over time.',
          ),
          'dividends?': type('number').describe(
            'Cash payments to shareholders in the form of dividends, typically reported as negative values.',
          ),
          'effect_of_currency_exchange_rate?': type('number').describe(
            'Impact of foreign exchange rate changes on cash and cash equivalents denominated in foreign currencies.',
          ),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
          ),
          'fiscal_quarter?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
          'fiscal_year?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal year for the reporting period.'),
          'income_loss_from_discontinued_operations?': type('number').describe(
            'After-tax income or loss from business operations that have been discontinued.',
          ),
          'long_term_debt_issuances_repayments?': type('number').describe(
            'Net cash flows from issuing or repaying long-term debt obligations.',
          ),
          'net_cash_from_financing_activities?': type('number').describe(
            'Total cash generated or used by financing activities, including debt issuance, debt repayment, dividends, and share transactions.',
          ),
          'net_cash_from_financing_activities_continuing_operations?': type('number').describe(
            'Cash flows from financing activities of continuing operations before discontinued operations.',
          ),
          'net_cash_from_financing_activities_discontinued_operations?': type('number').describe(
            'Cash flows from financing activities of discontinued business segments.',
          ),
          'net_cash_from_investing_activities?': type('number').describe(
            'Total cash generated or used by investing activities, including capital expenditures, acquisitions, and asset sales.',
          ),
          'net_cash_from_investing_activities_continuing_operations?': type('number').describe(
            'Cash flows from investing activities of continuing operations before discontinued operations.',
          ),
          'net_cash_from_investing_activities_discontinued_operations?': type('number').describe(
            'Cash flows from investing activities of discontinued business segments.',
          ),
          'net_cash_from_operating_activities?': type('number').describe(
            'Total cash generated or used by operating activities, representing cash flow from core business operations.',
          ),
          'net_cash_from_operating_activities_discontinued_operations?': type('number').describe(
            'Cash flows from operating activities of discontinued business segments.',
          ),
          'net_income?': type('number').describe(
            'Net income used as the starting point for operating cash flow calculations.',
          ),
          'noncontrolling_interests?': type('number').describe(
            'Cash flows related to minority shareholders in consolidated subsidiaries.',
          ),
          'other_cash_adjustments?': type('number').describe(
            'Other miscellaneous adjustments to cash flows not classified elsewhere.',
          ),
          'other_financing_activities?': type('number').describe(
            'Cash flows from financing activities not classified elsewhere, including share repurchases and other equity transactions.',
          ),
          'other_investing_activities?': type('number').describe(
            'Cash flows from investing activities not classified elsewhere, including acquisitions, divestitures, and investments.',
          ),
          'other_operating_activities?': type('number').describe(
            'Other adjustments to reconcile net income to operating cash flow not classified elsewhere.',
          ),
          'period_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The last date of the reporting period (formatted as YYYY-MM-DD).'),
          'purchase_of_property_plant_and_equipment?': type('number').describe(
            'Cash outflows for capital expenditures on fixed assets, typically reported as negative values.',
          ),
          'sale_of_property_plant_and_equipment?': type('number').describe(
            'Cash inflows from disposing of fixed assets, typically reported as positive values.',
          ),
          'short_term_debt_issuances_repayments?': type('number').describe(
            'Net cash flows from issuing or repaying short-term debt obligations.',
          ),
          'tickers?': type('string[]').describe(
            'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
          ),
          'timeframe?': type('string').describe(
            'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFinancialsV1IncomeStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'period_end?': 'string',
      'period_end.gt?': 'string',
      'period_end.gte?': 'string',
      'period_end.lt?': 'string',
      'period_end.lte?': 'string',
      'filing_date?': 'string',
      'filing_date.gt?': 'string',
      'filing_date.gte?': 'string',
      'filing_date.lt?': 'string',
      'filing_date.lte?': 'string',
      'fiscal_year?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_year.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiscal_quarter.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timeframe?': 'string',
      'timeframe.any_of?': 'string',
      'timeframe.gt?': 'string',
      'timeframe.gte?': 'string',
      'timeframe.lt?': 'string',
      'timeframe.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'basic_earnings_per_share?': type('number').describe(
            'Earnings per share calculated using the weighted average number of basic shares outstanding. For TTM records, recalculated as TTM net income divided by average basic shares outstanding over the four quarters.',
          ),
          'basic_shares_outstanding?': type('number').describe(
            'Weighted average number of common shares outstanding during the period, used in basic EPS calculation. For TTM records, represents the average over the four most recent quarters.',
          ),
          'cik?': type('string').describe(
            "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
          ),
          'consolidated_net_income_loss?': type('number').describe(
            'Total net income or loss for the consolidated entity including all subsidiaries.',
          ),
          'cost_of_revenue?': type('number').describe(
            'Direct costs attributable to the production of goods or services sold, also known as cost of goods sold (COGS).',
          ),
          'depreciation_depletion_amortization?': type('number').describe(
            'Non-cash expenses representing the allocation of asset costs over their useful lives.',
          ),
          'diluted_earnings_per_share?': type('number').describe(
            'Earnings per share calculated using diluted shares outstanding, including the effect of potentially dilutive securities. For TTM records, recalculated as TTM net income divided by average diluted shares outstanding over the four quarters.',
          ),
          'diluted_shares_outstanding?': type('number').describe(
            'Weighted average number of shares outstanding including the dilutive effect of stock options, warrants, and convertible securities. For TTM records, represents the average over the four most recent quarters.',
          ),
          'discontinued_operations?': type('number').describe(
            'After-tax results from business segments that have been or will be disposed of.',
          ),
          'ebitda?': type('number').describe(
            'Earnings before interest, taxes, depreciation, and amortization, a measure of operating performance.',
          ),
          'equity_in_affiliates?': type('number').describe(
            "The company's share of income or losses from equity method investments in affiliated companies.",
          ),
          'extraordinary_items?': type('number').describe(
            'Unusual and infrequent gains or losses that are both unusual in nature and infrequent in occurrence.',
          ),
          'filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
          ),
          'fiscal_quarter?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
          'fiscal_year?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The fiscal year for the reporting period.'),
          'gross_profit?': type('number').describe(
            'Revenue minus cost of revenue, representing profit before operating expenses.',
          ),
          'income_before_income_taxes?': type('number').describe(
            'Pre-tax income calculated as operating income plus total other income/expense.',
          ),
          'income_taxes?': type('number').describe('Income tax expense or benefit for the period.'),
          'interest_expense?': type('number').describe(
            'Cost of borrowed funds, including interest on debt and other financing obligations.',
          ),
          'interest_income?': type('number').describe(
            'Income earned from interest-bearing investments and cash equivalents.',
          ),
          'net_income_loss_attributable_common_shareholders?': type('number').describe(
            'Net income or loss available to common shareholders after preferred dividends and noncontrolling interests.',
          ),
          'noncontrolling_interest?': type('number').describe(
            'The portion of net income attributable to minority shareholders in consolidated subsidiaries.',
          ),
          'operating_income?': type('number').describe(
            'Income from operations calculated as gross profit minus total operating expenses, excluding non-operating items.',
          ),
          'other_income_expense?': type('number').describe(
            "Non-operating income and expenses not related to the company's core business operations.",
          ),
          'other_operating_expenses?': type('number').describe(
            'Operating expenses not classified in the main expense categories.',
          ),
          'period_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The last date of the reporting period (formatted as YYYY-MM-DD).'),
          'preferred_stock_dividends_declared?': type('number').describe(
            'Dividends declared on preferred stock during the period.',
          ),
          'research_development?': type('number').describe(
            'Expenses incurred for research and development activities to create new products or improve existing ones.',
          ),
          'revenue?': type('number').describe(
            "Total revenue or net sales for the period, representing the company's gross income from operations.",
          ),
          'selling_general_administrative?': type('number').describe(
            'Expenses related to selling products and general administrative costs not directly tied to production.',
          ),
          'tickers?': type('string[]').describe(
            'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
          ),
          'timeframe?': type('string').describe(
            'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
          ),
          'total_operating_expenses?': type('number').describe(
            'Sum of all operating expenses including cost of revenue, SG&A, R&D, depreciation, and other operating expenses.',
          ),
          'total_other_income_expense?': type('number').describe(
            'Net total of all non-operating income and expenses including interest income, interest expense, and other items.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksFinancialsV1RatiosHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'cik?': 'string',
      'cik.any_of?': 'string',
      'cik.gt?': 'string',
      'cik.gte?': 'string',
      'cik.lt?': 'string',
      'cik.lte?': 'string',
      'price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'average_volume?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'average_volume.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'average_volume.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'average_volume.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'average_volume.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'market_cap?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'market_cap.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'market_cap.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'market_cap.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'market_cap.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'earnings_per_share?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'earnings_per_share.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'earnings_per_share.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'earnings_per_share.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'earnings_per_share.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_earnings?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_earnings.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_earnings.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_earnings.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_earnings.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_book?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_book.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_book.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_book.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_book.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_sales?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_sales.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_sales.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_sales.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_sales.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_cash_flow?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_cash_flow.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_cash_flow.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_cash_flow.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_cash_flow.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_free_cash_flow?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_free_cash_flow.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_free_cash_flow.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_free_cash_flow.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_to_free_cash_flow.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'dividend_yield?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'dividend_yield.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'dividend_yield.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'dividend_yield.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'dividend_yield.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_assets?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_assets.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_assets.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_assets.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_assets.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_equity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_equity.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_equity.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_equity.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'return_on_equity.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'debt_to_equity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'debt_to_equity.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'debt_to_equity.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'debt_to_equity.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'debt_to_equity.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'current?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'current.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'current.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'current.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'current.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quick?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quick.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quick.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quick.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quick.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_sales?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_sales.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_sales.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_sales.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_sales.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_ebitda?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_ebitda.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_ebitda.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_ebitda.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ev_to_ebitda.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'enterprise_value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'enterprise_value.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'enterprise_value.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'enterprise_value.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'enterprise_value.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_cash_flow?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_cash_flow.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_cash_flow.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_cash_flow.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_cash_flow.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'average_volume?': type('number').describe(
            'Average trading volume over the last 30 trading days, providing context for liquidity.',
          ),
          'cash?': type('number').describe(
            'Cash ratio, calculated as cash and cash equivalents divided by current liabilities, measuring the most liquid form of liquidity coverage.',
          ),
          'cik?': type('string').describe(
            'Central Index Key (CIK) number assigned by the SEC to identify the company.',
          ),
          'current?': type('number').describe(
            'Current ratio, calculated as total current assets divided by total current liabilities, measuring short-term liquidity.',
          ),
          date: type('string').describe(
            'Date for which the ratios are calculated, representing the trading date with available price data.',
          ),
          'debt_to_equity?': type('number').describe(
            "Debt-to-equity ratio, calculated as total debt (current debt plus long-term debt) divided by total shareholders' equity, measuring financial leverage.",
          ),
          'dividend_yield?': type('number').describe(
            'Dividend yield, calculated as annual dividends per share divided by stock price, measuring the income return on investment.',
          ),
          'earnings_per_share?': type('number').describe(
            'Earnings per share, calculated as trailing twelve months (TTM) net income available to common shareholders divided by point-in-time shares outstanding as of the price date, assuming all shares of other share classes are converted to this share class. This is not weighted average basic or diluted shares outstanding, so this value will not match the reported basic or diluted EPS on the income statements endpoint.',
          ),
          'enterprise_value?': type('number').describe(
            'Enterprise value, calculated as market capitalization plus total debt minus cash and cash equivalents, representing total company value.',
          ),
          'ev_to_ebitda?': type('number').describe(
            'Enterprise value to EBITDA ratio, calculated as enterprise value divided by EBITDA, measuring company valuation relative to earnings before interest, taxes, depreciation, and amortization.',
          ),
          'ev_to_sales?': type('number').describe(
            'Enterprise value to sales ratio, calculated as enterprise value divided by revenue, measuring company valuation relative to sales.',
          ),
          'free_cash_flow?': type('number').describe(
            'Free cash flow, calculated as operating cash flow minus capital expenditures (purchase of property, plant, and equipment).',
          ),
          'market_cap?': type('number').describe(
            'Market capitalization, calculated as stock price multiplied by total shares outstanding.',
          ),
          price: type('number').describe(
            'Stock price used in ratio calculations, typically the closing price for the given date.',
          ),
          'price_to_book?': type('number').describe(
            'Price-to-book ratio, calculated as stock price divided by book value per share, comparing market value to book value.',
          ),
          'price_to_cash_flow?': type('number').describe(
            'Price-to-cash-flow ratio, calculated as stock price divided by operating cash flow per share. Only calculated when operating cash flow per share is positive.',
          ),
          'price_to_earnings?': type('number').describe(
            'Price-to-earnings ratio, calculated as stock price divided by earnings per share. Only calculated when earnings per share is positive.',
          ),
          'price_to_free_cash_flow?': type('number').describe(
            'Price-to-free-cash-flow ratio, calculated as stock price divided by free cash flow per share. Only calculated when free cash flow per share is positive.',
          ),
          'price_to_sales?': type('number').describe(
            'Price-to-sales ratio, calculated as stock price divided by revenue per share, measuring valuation relative to sales.',
          ),
          'quick?': type('number').describe(
            'Quick ratio (acid-test ratio), calculated as (current assets minus inventories) divided by current liabilities, measuring immediate liquidity.',
          ),
          'return_on_assets?': type('number').describe(
            'Return on assets ratio, calculated as net income divided by total assets, measuring how efficiently a company uses its assets to generate profit.',
          ),
          'return_on_equity?': type('number').describe(
            "Return on equity ratio, calculated as net income divided by total shareholders' equity, measuring profitability relative to shareholders' equity.",
          ),
          ticker: type('string').describe('Stock ticker symbol for the company.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksInsidersVXActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'issuer_cik?': 'string',
      'issuer_cik.any_of?': 'string',
      'transaction_date?': 'string',
      'transaction_date.gt?': 'string',
      'transaction_date.gte?': 'string',
      'transaction_date.lt?': 'string',
      'transaction_date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'issuer_cik?': type('string').describe(
            'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          ),
          'issuer_name?': type('string').describe(
            'Name of the issuer company as reported in the filings.',
          ),
          'last_filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
          ),
          net_shares: type('number').describe('Shares purchased minus shares sold.'),
          net_value: type('number').describe('Value purchased minus value sold in USD.'),
          planned_purchase_value: type('number').describe(
            'Value of shares purchased under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
          ),
          planned_sale_value: type('number').describe(
            'Value of shares sold under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
          ),
          purchase_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of open-market purchase transactions.'),
          purchase_shares: type('number').describe('Shares purchased.'),
          purchase_value: type('number').describe('Value of shares purchased in USD.'),
          purchaser_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of distinct insiders who purchased.'),
          sale_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of open-market sale transactions.'),
          sale_shares: type('number').describe('Shares sold.'),
          sale_value: type('number').describe('Value of shares sold in USD.'),
          seller_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of distinct insiders who sold.'),
          'tickers?': type('string[]').describe(
            'Ticker symbols of the issuer as of the transaction date. Multiple symbols may indicate different share classes; the totals cover the issuer, not each ticker.',
          ),
          'transaction_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the transactions (formatted as YYYY-MM-DD).'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksInsidersVXHoldingsHandler = defineHandler({
  query: {
    '~standard': type({
      'tickers?': 'string',
      'tickers.all_of?': 'string',
      'tickers.any_of?': 'string',
      'issuer_cik?': 'string',
      'issuer_cik.any_of?': 'string',
      'owner_cik?': 'string',
      'owner_cik.any_of?': 'string',
      'last_filing_date?': 'string',
      'last_filing_date.gt?': 'string',
      'last_filing_date.gte?': 'string',
      'last_filing_date.lt?': 'string',
      'last_filing_date.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          filing_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of Form 3, 4, and 5 filings by the owner for this issuer.'),
          'first_filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "Date of the owner's first Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD). Filings begin in 2003.",
          ),
          'issuer_cik?': type('string').describe(
            'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          ),
          'issuer_name?': type('string').describe(
            'Name of the issuer company as reported in the most recent filing.',
          ),
          'last_filing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            "Date of the owner's most recent Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD).",
          ),
          'officer_title?': type('string').describe(
            'Title of the officer in the most recent filing, if the reporting owner is an officer.',
          ),
          'oldest_position_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Earliest as_of_date among the summed positions (formatted as YYYY-MM-DD). A date far behind last_filing_date means at least one position has not been restated recently and may be stale.',
          ),
          'owner_cik?': type('string').describe(
            'SEC Central Index Key of the reporting owner (10 digits, zero-padded). Stable across issuers and years; use it to follow a person through the Form 3, 4, and 5 endpoints.',
          ),
          'owner_name?': type('string').describe(
            'Name of the reporting owner (individual or entity) as reported in the most recent filing.',
          ),
          'ownership_pct?': type('number').describe(
            "shares_owned as a percentage of the issuer's shares outstanding (largest share class) as of last_filing_date. Absent when shares outstanding is not available for the issuer.",
          ),
          'position_count?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of positions summed into shares_owned: one for direct holdings plus one per indirect vehicle.',
            ),
          'roles?': type('string[]').describe(
            'Relationships of the reporting owner to the issuer in the most recent filing. Possible values: director, officer, ten_percent_owner, other.',
          ),
          'shares_owned?': type('number').describe(
            "Shares of the issuer's non-derivative securities the owner holds: the sum of the latest reported balance of each position (direct, and each indirect vehicle) across their Form 3, 4, and 5 filings. As filed, not adjusted for splits. Unexercised options and other derivative securities are not included. Absent when the owner has never reported a share balance.",
          ),
          'shares_owned_direct?': type('number').describe(
            "Shares held directly, in the owner's own name.",
          ),
          'shares_owned_indirect?': type('number').describe(
            'Shares held indirectly through trusts, LLCs, family members, and other vehicles.',
          ),
          'tickers?': type('string[]').describe(
            "Ticker symbols of the issuer as of the owner's most recent filing. Multiple symbols may indicate different share classes.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksTaxonomiesVXDisclosuresHandler = defineHandler({
  query: {
    '~standard': type({
      'taxonomy?': 'string',
      'taxonomy.any_of?': 'string',
      'taxonomy.gt?': 'string',
      'taxonomy.gte?': 'string',
      'taxonomy.lt?': 'string',
      'taxonomy.lte?': 'string',
      'primary_category?': 'string',
      'primary_category.any_of?': 'string',
      'primary_category.gt?': 'string',
      'primary_category.gte?': 'string',
      'primary_category.lt?': 'string',
      'primary_category.lte?': 'string',
      'secondary_category?': 'string',
      'secondary_category.any_of?': 'string',
      'secondary_category.gt?': 'string',
      'secondary_category.gte?': 'string',
      'secondary_category.lt?': 'string',
      'secondary_category.lte?': 'string',
      'tertiary_category?': 'string',
      'tertiary_category.any_of?': 'string',
      'tertiary_category.gt?': 'string',
      'tertiary_category.gte?': 'string',
      'tertiary_category.lt?': 'string',
      'tertiary_category.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'description?': type('string').describe(
            'Detailed explanation of what the disclosure category covers, including typical examples.',
          ),
          'primary_category?': type('string').describe('Top-level disclosure category.'),
          'secondary_category?': type('string').describe('Mid-level disclosure category.'),
          taxonomy: type('string').describe(
            "Taxonomy version that defines this classification (e.g., '1.0').",
          ),
          'tertiary_category?': type('string').describe('Most specific disclosure category.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksTaxonomiesVXRiskFactorsHandler = defineHandler({
  query: {
    '~standard': type({
      'taxonomy?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'taxonomy.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'taxonomy.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'taxonomy.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'taxonomy.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'primary_category?': 'string',
      'primary_category.any_of?': 'string',
      'primary_category.gt?': 'string',
      'primary_category.gte?': 'string',
      'primary_category.lt?': 'string',
      'primary_category.lte?': 'string',
      'secondary_category?': 'string',
      'secondary_category.any_of?': 'string',
      'secondary_category.gt?': 'string',
      'secondary_category.gte?': 'string',
      'secondary_category.lt?': 'string',
      'secondary_category.lte?': 'string',
      'tertiary_category?': 'string',
      'tertiary_category.any_of?': 'string',
      'tertiary_category.gt?': 'string',
      'tertiary_category.gte?': 'string',
      'tertiary_category.lt?': 'string',
      'tertiary_category.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'description?': type('string').describe(
            'Detailed explanation of what this risk category encompasses, including specific examples and potential impacts',
          ),
          'primary_category?': type('string').describe('Top-level risk category'),
          'secondary_category?': type('string').describe('Mid-level risk category'),
          taxonomy: type('number').describe(
            "Version identifier (e.g., '1.0', '1.1') for the taxonomy",
          ),
          'tertiary_category?': type('string').describe('Most specific risk classification'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksV1DividendsHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'ex_dividend_date?': 'string',
      'ex_dividend_date.gt?': 'string',
      'ex_dividend_date.gte?': 'string',
      'ex_dividend_date.lt?': 'string',
      'ex_dividend_date.lte?': 'string',
      'frequency?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'frequency.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'frequency.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'frequency.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'frequency.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'distribution_type?': "'recurring' | 'special' | 'supplemental' | 'irregular' | 'unknown'",
      'distribution_type.any_of?':
        "'recurring' | 'special' | 'supplemental' | 'irregular' | 'unknown'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'cash_amount?': type('number').describe(
            'Original dividend amount per share in the specified currency',
          ),
          'currency?': type('string').describe(
            'Currency code for the dividend payment (e.g., USD, CAD)',
          ),
          'declaration_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the company officially announced the dividend'),
          distribution_type: type('string').describe(
            "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
          ),
          'ex_dividend_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the stock begins trading without the dividend value'),
          'frequency?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              "How many times per year this dividend is expected to occur. A value of 0 means the distribution is non-recurring or irregular (e.g., special, supplemental, or a one-off dividend). Other possible values include 1 (annual), 2 (semi-annual), 3 (trimester), 4 (quarterly), 12 (monthly), 24 (bi-monthly), 52 (weekly), 104 (bi-weekly), and 365 (daily) depending on the issuer's declared or inferred payout cadence.",
            ),
          'historical_adjustment_factor?': type('number').describe(
            "Cumulative adjustment factor used to offset dividend effects on historical prices. To adjust a historical price for dividends: for a price on date D, find the first dividend whose `ex_dividend_date` is after date D and multiply the price by that dividend's `historical_adjustment_factor`.",
          ),
          'id?': type('string').describe('Unique identifier for each dividend record'),
          'pay_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date when the dividend payment is distributed to shareholders'),
          'record_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Date when shareholders must be on record to be eligible for the dividend payment',
          ),
          'split_adjusted_cash_amount?': type('number').describe(
            'Dividend amount adjusted for stock splits that occurred after the dividend was paid, expressed on a current share basis',
          ),
          'ticker?': type('string').describe('Stock symbol for the company issuing the dividend'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksV1ExchangesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'acronym?': type('string').describe(
            'Short acronym or abbreviation (may be null for some venues).',
          ),
          id: type('string').describe('Numeric identifier for the trading venue or exchange.'),
          locale: type('string').describe('Geographic location code.'),
          'mic?': type('string').describe(
            'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the market (may be empty for some venues).',
          ),
          name: type('string').describe(
            'Full official name of the exchange, trading venue, or reporting facility.',
          ),
          'operating_mic?': type('string').describe(
            'Operating Market Identifier Code - identifies the specific operating entity or parent organization.',
          ),
          'participant_id?': type('string').describe(
            'Single-character participant identifier used in market data feeds and trade reporting.',
          ),
          type: type('string').describe(
            "Type of trading venue: 'exchange' for stock exchanges, 'TRF' for Trade Reporting Facilities, 'SIP' for Securities Information Processors, 'ORF' for OTC Reporting Facility.",
          ),
          'url?': type('string').describe(
            'Official website URL of the organization operating the venue.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksV1ShortInterestHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'days_to_cover?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'days_to_cover.any_of?': 'string',
      'days_to_cover.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'days_to_cover.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'days_to_cover.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'days_to_cover.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'settlement_date?': 'string',
      'settlement_date.any_of?': 'string',
      'settlement_date.gt?': 'string',
      'settlement_date.gte?': 'string',
      'settlement_date.lt?': 'string',
      'settlement_date.lte?': 'string',
      'avg_daily_volume?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'avg_daily_volume.any_of?': 'string',
      'avg_daily_volume.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'avg_daily_volume.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'avg_daily_volume.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'avg_daily_volume.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          avg_daily_volume: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The average daily trading volume for the stock over a specified period, typically used to contextualize short interest.',
            ),
          days_to_cover: type('number').describe(
            'Calculated as short_interest divided by avg_daily_volume, representing the estimated number of days it would take to cover all short positions based on average trading volume.',
          ),
          settlement_date: type('string').describe(
            'The date (formatted as YYYY-MM-DD) on which the short interest data is considered settled, typically based on exchange reporting schedules.',
          ),
          'short_interest?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total number of shares that have been sold short but have not yet been covered or closed out.',
            ),
          'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksV1ShortVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'short_volume_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'short_volume_ratio.any_of?': 'string',
      'short_volume_ratio.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'short_volume_ratio.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'short_volume_ratio.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'short_volume_ratio.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'adf_short_volume?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Short volume reported via the Alternative Display Facility (ADF), excluding exempt volume.',
            ),
          'adf_short_volume_exempt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Short volume reported via ADF that was marked as exempt.'),
          date: type('string').describe(
            'The date of trade activity reported in the format YYYY-MM-DD',
          ),
          'exempt_volume?': type('number').describe(
            'Portion of short volume that was marked as exempt from regulation SHO.',
          ),
          'nasdaq_carteret_short_volume?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              "Short volume reported from Nasdaq's Carteret facility, excluding exempt volume.",
            ),
          'nasdaq_carteret_short_volume_exempt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Short volume from Nasdaq Carteret that was marked as exempt.'),
          'nasdaq_chicago_short_volume?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              "Short volume reported from Nasdaq's Chicago facility, excluding exempt volume.",
            ),
          'nasdaq_chicago_short_volume_exempt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Short volume from Nasdaq Chicago that was marked as exempt.'),
          'non_exempt_volume?': type('number').describe(
            'Portion of short volume that was not exempt from regulation SHO (i.e., short_volume - exempt_volume).',
          ),
          'nyse_short_volume?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Short volume reported from NYSE facilities, excluding exempt volume.'),
          'nyse_short_volume_exempt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Short volume from NYSE facilities that was marked as exempt.'),
          'short_volume?': type('number').describe(
            'Total number of shares sold short across all venues for the ticker on the given date.',
          ),
          'short_volume_ratio?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The percentage of total volume that was sold short. Calculated as (short_volume / total_volume) * 100.',
            ),
          'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
          'total_volume?': type('number').describe(
            'Total reported volume across all venues for the ticker on the given date.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksV1SplitsHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'execution_date?': 'string',
      'execution_date.gt?': 'string',
      'execution_date.gte?': 'string',
      'execution_date.lt?': 'string',
      'execution_date.lte?': 'string',
      'adjustment_type?': "'forward_split' | 'reverse_split' | 'stock_dividend'",
      'adjustment_type.any_of?': "'forward_split' | 'reverse_split' | 'stock_dividend'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          adjustment_type: type('string').describe(
            'Classification of the share-change event. Possible values include: forward_split (share count increases), reverse_split (share count decreases), stock_dividend (shares issued as a dividend)',
          ),
          'execution_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'Date when the stock split takes effect. The adjustment is applied overnight. On the prior trading day, the post-market session is the last session that shows pre-split prices. On the execution date, all trading is already adjusted for the split. This includes the pre-market session.',
          ),
          'historical_adjustment_factor?': type('number').describe(
            'Cumulative adjustment factor used to offset split effects on historical prices. To adjust a historical price for splits: for a price on date D, find the first split whose `execution_date` is after date D and multiply the unadjusted price by the `historical_adjustment_factor`.',
          ),
          'id?': type('string').describe('Unique identifier for each stock split event'),
          'split_from?': type('number').describe('Denominator of the split ratio (old shares)'),
          'split_to?': type('number').describe('Numerator of the split ratio (new shares)'),
          'ticker?': type('string').describe(
            'Stock symbol for the company that executed the split',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getStocksVXFloatHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'free_float_percent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_float_percent.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_float_percent.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_float_percent.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'free_float_percent.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The effective date of the free float measurement.'),
          'free_float?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              "Number of shares freely tradable in the market. Free float shares represent the portion of a company's outstanding shares that is freely tradable in the market, excluding any holdings considered strategic, controlling, or long term. This excludes insiders, directors, founders, 5 percent plus shareholders, cross holdings, government stakes except pensions, restricted or locked up shares, employee plans, and any entities with board influence, leaving only shares that are genuinely available for public trading.",
            ),
          'free_float_percent?': type('number').describe(
            'Percentage of total shares outstanding that are available for public trading, rounded to two decimal places.',
          ),
          'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getTmxV1CorporateEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'type?': 'string',
      'type.any_of?': 'string',
      'type.gt?': 'string',
      'type.gte?': 'string',
      'type.lt?': 'string',
      'type.lte?': 'string',
      'status?': 'string',
      'status.any_of?': 'string',
      'status.gt?': 'string',
      'status.gte?': 'string',
      'status.lt?': 'string',
      'status.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'isin?': 'string',
      'isin.any_of?': 'string',
      'isin.gt?': 'string',
      'isin.gte?': 'string',
      'isin.lt?': 'string',
      'isin.lte?': 'string',
      'trading_venue?': 'string',
      'trading_venue.any_of?': 'string',
      'trading_venue.gt?': 'string',
      'trading_venue.gte?': 'string',
      'trading_venue.lt?': 'string',
      'trading_venue.lte?': 'string',
      'tmx_company_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_record_id?': 'string',
      'tmx_record_id.any_of?': 'string',
      'tmx_record_id.gt?': 'string',
      'tmx_record_id.gte?': 'string',
      'tmx_record_id.lt?': 'string',
      'tmx_record_id.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'company_name?': type('string').describe('Full name of the company.'),
          'date?': type('string').describe(
            'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
          ),
          'isin?': type('string').describe(
            "Standard international identifier for the company's common stock.",
          ),
          'name?': type('string').describe('Name or title of the event.'),
          'status?': type('string').describe(
            'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
          ),
          'ticker?': type('string').describe("The company's stock symbol."),
          'tmx_company_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique numeric identifier for the company used by TMX.'),
          'tmx_record_id?': type('string').describe(
            'The unique alphanumeric identifier for the event record used by TMX.',
          ),
          'trading_venue?': type('string').describe(
            "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
          ),
          'type?': type('string').describe(
            'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
          ),
          'url?': type('string').describe(
            'URL linking to the primary public source of the event announcement, if available.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1ConversionFromToHandler = defineHandler({
  param: { '~standard': type({ from: 'string', to: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'precision?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      converted: type('number').describe('The result of the conversion.'),
      from: type('string').describe('The "from" currency symbol.'),
      initialAmount: type('number').describe('The amount to convert.'),
      'last?': type({
        ask: type('number').describe('The ask price.'),
        bid: type('number').describe('The bid price.'),
        exchange: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
      }).describe('Contains the requested quote data for the specified forex currency pair.'),
      request_id: type('string').describe('A request id assigned by the server.'),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      to: type('string').describe('The "to" currency symbol.'),
    })['~standard'],
  },
})

export const getV1HistoricCryptoFromToDateHandler = defineHandler({
  param: {
    '~standard': type({
      from: 'string',
      to: 'string',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(type('string').describe("The status of this request's response.")).and(
      type({
        day: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date that was evaluated from the request.'),
        map: type({}).describe('A map for shortened result keys.'),
        msLatency: type('number.integer').describe(
          'The milliseconds of latency for the query results.',
        ),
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
      }),
    )['~standard'],
  },
})

export const getV1HistoricForexFromToDateHandler = defineHandler({
  param: {
    '~standard': type({
      from: 'string',
      to: 'string',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ status: type('string').describe("The status of this request's response.") }),
    ).and(
      type({
        day: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date that was evaluated from the request.'),
        map: type({}).describe('A map for shortened result keys.'),
        msLatency: type('number.integer').describe(
          'The milliseconds of latency for the query results.',
        ),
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
      }),
    )['~standard'],
  },
})

export const getV1IndicatorsEmaCryptoTickerHandler = defineHandler({
  param: { '~standard': type({ cryptoTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsEmaFxTickerHandler = defineHandler({
  param: { '~standard': type({ fxTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsEmaIndicesTickerHandler = defineHandler({
  param: { '~standard': type({ indicesTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsEmaOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsEmaStockTickerHandler = defineHandler({
  param: { '~standard': type({ stockTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the EMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsMacdCryptoTickerHandler = defineHandler({
  param: { '~standard': type({ cryptoTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsMacdFxTickerHandler = defineHandler({
  param: { '~standard': type({ fxTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsMacdIndicesTickerHandler = defineHandler({
  param: { '~standard': type({ indicesTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsMacdOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsMacdStockTickerHandler = defineHandler({
  param: { '~standard': type({ stockTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'short_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'long_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'signal_window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'histogram?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
              ),
            'signal?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
              ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe(
            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          ),
      }).describe('The results of the MACD indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsRsiCryptoTickerHandler = defineHandler({
  param: { '~standard': type({ cryptoTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsRsiFxTickerHandler = defineHandler({
  param: { '~standard': type({ fxTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsRsiIndicesTickerHandler = defineHandler({
  param: { '~standard': type({ indicesTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsRsiOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsRsiStockTickerHandler = defineHandler({
  param: { '~standard': type({ stockTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the RSI indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsSmaCryptoTickerHandler = defineHandler({
  param: { '~standard': type({ cryptoTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsSmaFxTickerHandler = defineHandler({
  param: { '~standard': type({ fxTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsSmaIndicesTickerHandler = defineHandler({
  param: { '~standard': type({ indicesTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsSmaOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1IndicatorsSmaStockTickerHandler = defineHandler({
  param: { '~standard': type({ stockTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'window?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'series_type?': "'open' | 'high' | 'low' | 'close'",
      'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 5000'),
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type({
        'underlying?': type({
          'aggregates?': type(
            type({
              c: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The close price for the symbol in the given time period.'),
              h: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The highest price for the symbol in the given time period.'),
              l: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The lowest price for the symbol in the given time period.'),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The Unix Msec timestamp for the start of the aggregate window.'),
              v: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trading volume of the symbol in the given time period.'),
              vw: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('The array of aggregates used in the calculation of this indicator.'),
          'url?': type('string').describe(
            'The URL which can be used to request the underlying aggregates used in this request.',
          ),
        }).describe('The underlying aggregates used.'),
        'values?': type(
          type({
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The Unix Msec timestamp from the last aggregate used in this calculation.',
              ),
            'value?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
              ),
          }),
        )
          .array()
          .describe('Timestamp or indicator value.'),
      }).describe('The results of the SMA indicator calculation.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1LastCryptoFromToHandler = defineHandler({
  param: { '~standard': type({ from: 'string', to: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'last?': type({
        'conditions?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          ),
        exchange: type('number.integer').describe(
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
        ),
        price: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
        ),
        size: type('number').describe('The size of a trade (also known as volume).'),
        timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
      }).describe('Contains the requested trade data for the specified cryptocurrency pair.'),
      request_id: type('string').describe('A request id assigned by the server.'),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
    })['~standard'],
  },
})

export const getV1LastQuoteCurrenciesFromToHandler = defineHandler({
  param: { '~standard': type({ from: 'string', to: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'last?': type({
        ask: type('number').describe('The ask price.'),
        bid: type('number').describe('The bid price.'),
        exchange: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
      }).describe('Contains the requested quote data for the specified forex currency pair.'),
      request_id: type('string').describe('A request id assigned by the server.'),
      status: type('string').describe("The status of this request's response."),
      symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
    })['~standard'],
  },
})

export const getV1MarketstatusNowHandler = defineHandler({
  response: {
    '~standard': type({
      'afterHours?': type('boolean').describe('Whether or not the market is in post-market hours.'),
      'currencies?': type({
        'crypto?': type('string').describe('The status of the crypto market.'),
        'fx?': type('string').describe('The status of the forex market.'),
      }).describe('Contains the status of various currency markets.'),
      'earlyHours?': type('boolean').describe('Whether or not the market is in pre-market hours.'),
      'exchanges?': type({
        'nasdaq?': type('string').describe('The status of the Nasdaq market.'),
        'nyse?': type('string').describe('The status of the NYSE market.'),
        'otc?': type('string').describe('The status of the OTC market.'),
      }).describe('Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).'),
      'indicesGroups?': type({
        'cccy?': type('string').describe(
          'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
        ),
        'cgi?': type('string').describe('The status of Cboe Global Indices ("CGI") trading hours.'),
        'dow_jones?': type('string').describe('The status of Dow Jones indices trading hours'),
        'ftse_russell?': type('string').describe(
          'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
        ),
        'msci?': type('string').describe(
          'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
        ),
        'mstar?': type('string').describe(
          'The status of Morningstar ("MSTAR") indices trading hours.',
        ),
        'mstarc?': type('string').describe(
          'The status of Morningstar Customer ("MSTARC") indices trading hours.',
        ),
        'nasdaq?': type('string').describe(
          'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
        ),
        's_and_p?': type('string').describe(
          'The status of Standard & Poor\'s ("S&P") indices trading hours.',
        ),
        'societe_generale?': type('string').describe(
          'The status of Societe Generale indices trading hours.',
        ),
      }).describe('Contains the status of various index groups (e.g., MSCI, FTSE Russell).'),
      'market?': type('string').describe('The status of the market as a whole.'),
      'overnight?': type('boolean').describe(
        'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
      ),
      'serverTime?': type('string').describe(
        'The current time of the server, returned as a date-time in RFC3339 format.',
      ),
    })['~standard'],
  },
})

export const getV1MarketstatusUpcomingHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'close?': type('string').describe(
          "The market close time on the holiday (if it's not closed).",
        ),
        'date?': type('string').describe('The date of the holiday.'),
        'exchange?': type('string').describe('Which market the record is for.'),
        'name?': type('string').describe('The name of the holiday.'),
        'open?': type('string').describe(
          "The market open time on the holiday (if it's not closed).",
        ),
        'status?': type('string').describe('The status of the market on the holiday.'),
      }),
    ).array()['~standard'],
  },
})

export const getV1OpenCloseCryptoFromToDateHandler = defineHandler({
  param: {
    '~standard': type({
      from: 'string',
      to: 'string',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1OpenCloseIndicesTickerDateHandler = defineHandler({
  param: { '~standard': type({ indicesTicker: 'string', date: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1OpenCloseOptionsTickerDateHandler = defineHandler({
  param: {
    '~standard': type({
      optionsTicker: 'string',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1OpenCloseStocksTickerDateHandler = defineHandler({
  param: {
    '~standard': type({
      stocksTicker: 'string',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1ReferenceIposHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'us_code?': 'string',
      'us_code.any_of?': 'string',
      'us_code.gt?': 'string',
      'us_code.gte?': 'string',
      'us_code.lt?': 'string',
      'us_code.lte?': 'string',
      'isin?': 'string',
      'isin.any_of?': 'string',
      'isin.gt?': 'string',
      'isin.gte?': 'string',
      'isin.lt?': 'string',
      'isin.lte?': 'string',
      'listing_date?': 'string',
      'listing_date.gt?': 'string',
      'listing_date.gte?': 'string',
      'listing_date.lt?': 'string',
      'listing_date.lte?': 'string',
      'ipo_status?':
        "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
      'ipo_status.any_of?':
        "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          'announced_date?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The date when the IPO event was announced.'),
          'currency_code?': type('string').describe('Underlying currency of the security.'),
          'final_issue_price?': type('number').describe(
            'The price set by the company and its underwriters before the IPO goes live.',
          ),
          'highest_offer_price?': type('number').describe(
            'The highest price within the IPO price range that the company might use to price the shares.',
          ),
          'ipo_status?': type('string').describe('The status of the IPO.'),
          'isin?': type('string').describe(
            'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
          ),
          'issuer_name?': type('string').describe('Name of issuer.'),
          'last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The date when the IPO event was last modified.'),
          'listing_date?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('First trading date for the newly listed entity.'),
          'lot_size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The minimum number of shares that an investor may apply for during an IPO.'),
          'lowest_offer_price?': type('number').describe(
            'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
          ),
          'max_shares_offered?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The upper limit of the shares that the company is offering to investors.'),
          'min_shares_offered?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The lower limit of shares that the company is willing to sell in the IPO.'),
          'primary_exchange?': type('string').describe(
            'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
          ),
          'security_description?': type('string').describe(
            'A brief description of the security. e.g. Class A Shares',
          ),
          'security_type?': type('string').describe(
            'The classification of the stock. For example, CS stands for Common Stock.',
          ),
          'shares_outstanding?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total number of shares that the company has issued and are held by investors.',
            ),
          'ticker?': type('string').describe('The ticker symbol of the IPO event.'),
          'total_offer_size?': type('number').describe(
            'The total amount raised by the company for IPO.',
          ),
          'us_code?': type('string').describe(
            'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV1ReferenceSecFilingsHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': type("'10-K' | '10-Q'").describe('Filing Type'),
      'filing_date?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'period_of_report_date?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'has_xbrl?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
      'entities.company_data.name?': 'string',
      'entities.company_data.cik?': type('string').describe('Central Index Key (CIK) Number'),
      'entities.company_data.ticker?': type('string').describe('Ticker'),
      'entities.company_data.sic?': type('string').describe(
        'Standard Industrial Classification (SIC)',
      ),
      'filing_date.gte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'filing_date.gt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'filing_date.lte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'filing_date.lt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The date when the filing was filed in YYYYMMDD format.'),
      'period_of_report_date.gte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'period_of_report_date.gt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'period_of_report_date.lte?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'period_of_report_date.lt?': type('string')
        .and(/^[0-9]{8}$/)
        .describe('The period of report for the filing in YYYYMMDD format.'),
      'entities.company_data.name.search?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': "'filing_date' | 'period_of_report_date'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next_url?': 'string',
      request_id: 'string',
      results: type(
        type({
          'acceptance_datetime?': type('string').describe(
            'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
          ),
          accession_number: type('string').describe('Filing Accession Number'),
          entities: type(
            type({
              'company_data?': type({
                cik: type('string').describe('Central Index Key (CIK) Number'),
                name: 'string',
                sic: type('string').describe('Standard Industrial Classification (SIC)'),
                'ticker?': type('string').describe('Ticker'),
              }),
              relation: type("'filer'").describe('Relationship of this entity to the filing.'),
            }).describe('A filing entity (e.g. the document filer).'),
          )
            .array()
            .describe('Entities related to the filing (e.g. the document filers).'),
          files_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of files associated with the filing.'),
          filing_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The date when the filing was filed in YYYYMMDD format.'),
          id: type('string').describe('Unique identifier for the filing.'),
          period_of_report_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The period of report for the filing in YYYYMMDD format.'),
          source_url: type('string.url').describe(
            'The source URL is a link back to the upstream source for this filing\ndocument.',
          ),
          type: type("'10-K' | '10-Q'").describe('Filing Type'),
          download_url: 'unknown',
        }),
      ).array(),
      status: 'string',
    })['~standard'],
  },
})

export const getV1ReferenceSecFilingsFilingIdHandler = defineHandler({
  param: {
    '~standard': type({ filing_id: type('string').describe('Unique identifier for the filing.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'results?': type({
        'acceptance_datetime?': type('string').describe(
          'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
        ),
        accession_number: type('string').describe('Filing Accession Number'),
        entities: type(
          type({
            'company_data?': type({
              cik: type('string').describe('Central Index Key (CIK) Number'),
              name: 'string',
              sic: type('string').describe('Standard Industrial Classification (SIC)'),
              'ticker?': type('string').describe('Ticker'),
            }),
            relation: type("'filer'").describe('Relationship of this entity to the filing.'),
          }).describe('A filing entity (e.g. the document filer).'),
        )
          .array()
          .describe('Entities related to the filing (e.g. the document filers).'),
        files_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of files associated with the filing.'),
        filing_date: type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        id: type('string').describe('Unique identifier for the filing.'),
        period_of_report_date: type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        source_url: type('string.url').describe(
          'The source URL is a link back to the upstream source for this filing\ndocument.',
        ),
        type: type("'10-K' | '10-Q'").describe('Filing Type'),
        download_url: 'unknown',
      }),
    })['~standard'],
  },
})

export const getV1ReferenceSecFilingsFilingIdFilesHandler = defineHandler({
  param: {
    '~standard': type({ filing_id: type('string').describe('Unique identifier for the filing.') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'sequence?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'filename?': type('string').describe('The name for the file.'),
      'sequence.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'sequence.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'sequence.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'sequence.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      'filename.gte?': type('string').describe('The name for the file.'),
      'filename.gt?': type('string').describe('The name for the file.'),
      'filename.lte?': type('string').describe('The name for the file.'),
      'filename.lt?': type('string').describe('The name for the file.'),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': "'sequence' | 'filename'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next_url?': 'string',
      request_id: 'string',
      results: type(
        type({
          description: type('string').describe('A description for the contents of the file.'),
          'filename?': type('string').describe('The name for the file.'),
          id: type('string').describe('An identifier unique to the filing for this data entry.'),
          sequence: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('File Sequence Number'),
          size_bytes: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The size of the file in bytes.'),
          source_url: type('string.url').describe(
            'The source URL is a link back to the upstream source for this file.',
          ),
          type: type('string').describe('The type of document contained in the file.'),
          file: 'unknown',
        }).describe(
          'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
        ),
      ).array(),
      status: 'string',
    })['~standard'],
  },
})

export const getV1ReferenceSecFilingsFilingIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      filing_id: type('string').describe('Unique identifier for the filing.'),
      file_id: type('string').describe('An identifier unique to the filing for this data entry.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      description: type('string').describe('A description for the contents of the file.'),
      'filename?': type('string').describe('The name for the file.'),
      id: type('string').describe('An identifier unique to the filing for this data entry.'),
      sequence: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File Sequence Number'),
      size_bytes: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The size of the file in bytes.'),
      source_url: type('string.url').describe(
        'The source URL is a link back to the upstream source for this file.',
      ),
      type: type('string').describe('The type of document contained in the file.'),
      file: 'unknown',
    }).describe(
      'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
    )['~standard'],
  },
})

export const getV1RelatedCompaniesTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          ticker: type('string').describe('A ticker related to the requested ticker.'),
        }).describe('The tickers related to the requested ticker.'),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
      'ticker?': type('string').describe('The ticker being queried.'),
    })['~standard'],
  },
})

export const getV2AggsGroupedLocaleGlobalMarketCryptoDateHandler = defineHandler({
  param: { '~standard': type({ date: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
        queryCount: type('number.integer').describe(
          'The number of aggregates (minute or day) used to generate the response.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        resultsCount: type('number.integer').describe(
          'The total number of results for this request.',
        ),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsGroupedLocaleGlobalMarketFxDateHandler = defineHandler({
  param: { '~standard': type({ date: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
        queryCount: type('number.integer').describe(
          'The number of aggregates (minute or day) used to generate the response.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        resultsCount: type('number.integer').describe(
          'The total number of results for this request.',
        ),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsGroupedLocaleUsMarketStocksDateHandler = defineHandler({
  param: { '~standard': type({ date: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
        queryCount: type('number.integer').describe(
          'The number of aggregates (minute or day) used to generate the response.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        resultsCount: type('number.integer').describe(
          'The total number of results for this request.',
        ),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerCryptoTickerPrevHandler = defineHandler({
  param: { '~standard': type({ cryptoTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the end of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: {
    '~standard': type({
      cryptoTicker: 'string',
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      from: 'string',
      to: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerForexTickerPrevHandler = defineHandler({
  param: { '~standard': type({ forexTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerForexTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: {
    '~standard': type({
      forexTicker: 'string',
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      from: 'string',
      to: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerIndicesTickerPrevHandler = defineHandler({
  param: { '~standard': type({ indicesTicker: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close value for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest value for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest value for the symbol in the given time period.'),
            o: type('number').describe('The open value for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: {
    '~standard': type({
      indicesTicker: 'string',
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      from: 'string',
      to: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'sort?': "'asc' | 'desc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close value for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest value for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest value for the symbol in the given time period.'),
            o: type('number').describe('The open value for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerOptionsTickerPrevHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: {
    '~standard': type({
      optionsTicker: 'string',
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      from: 'string',
      to: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerStocksTickerPrevHandler = defineHandler({
  param: { '~standard': type({ stocksTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ),
    ).and(
      type({
        'results?': type(
          type({
            T: type('string').describe('The exchange symbol that this item is traded under.'),
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            'vw?': type('number').describe('The volume weighted average price.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
      }),
    )['~standard'],
  },
})

export const getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: {
    '~standard': type({
      stocksTicker: 'string',
      multiplier: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
      from: 'string',
      to: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    ).and(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
      }),
    )['~standard'],
  },
})

export const getV2LastNbboStocksTickerHandler = defineHandler({
  param: { '~standard': type({ stocksTicker: 'string' })['~standard'] },
  response: {
    '~standard': type({
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type({
        'P?': type('number').describe('The ask price.'),
        'S?': type('number.integer').describe(
          'The ask size. This represents the number of shares sellers are offering at the given ask price.',
        ),
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        'X?': type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        'c?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          ),
        'f?': type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        'i?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The indicator code.',
          ),
        )
          .array()
          .describe(
            'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
          ),
        'p?': type('number').describe('The bid price.'),
        q: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          ),
        's?': type('number.integer').describe(
          'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
        ),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        'x?': type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
        'z?': type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
        ),
      }),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV2LastTradeOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  response: {
    '~standard': type({
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type({
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        'c?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
          ),
        'e?': type('number.integer').describe('The trade correction indicator.'),
        'f?': type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        i: type('string').describe(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
        ),
        p: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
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
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          ),
        'r?': type('number.integer').describe(
          'The ID for the Trade Reporting Facility where the trade took place.',
        ),
        's?': type('number').describe('The size of a trade (also known as volume).'),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        x: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
        'z?': type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
        ),
      }),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV2LastTradeStocksTickerHandler = defineHandler({
  param: { '~standard': type({ stocksTicker: 'string' })['~standard'] },
  response: {
    '~standard': type({
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type({
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        'c?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The condition code.',
          ),
        )
          .array()
          .describe(
            'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          ),
        ds: type('string').describe(
          'The size of the trade including the fractional component. This is represented as a decimal string.',
        ),
        'e?': type('number.integer').describe('The trade correction indicator.'),
        'f?': type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        i: type('string').describe(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
        ),
        p: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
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
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          ),
        'r?': type('number.integer').describe(
          'The ID for the Trade Reporting Facility where the trade took place.',
        ),
        's?': type('number').describe('The size of a trade (also known as volume).'),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        x: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
        'z?': type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
        ),
      }),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV2ReferenceNewsHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
      'published_utc?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'ticker.gte?': type('string').describe('The exchange symbol that this item is traded under.'),
      'ticker.gt?': type('string').describe('The exchange symbol that this item is traded under.'),
      'ticker.lte?': type('string').describe('The exchange symbol that this item is traded under.'),
      'ticker.lt?': type('string').describe('The exchange symbol that this item is traded under.'),
      'published_utc.gte?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'published_utc.gt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'published_utc.lte?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'published_utc.lt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': "'published_utc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe('The total number of results for this request.'),
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'amp_url?': type('string').describe(
            'The mobile friendly Accelerated Mobile Page (AMP) URL.',
          ),
          article_url: type('string').describe('A link to the news article.'),
          author: type('string').describe("The article's author."),
          'description?': type('string').describe('A description of the article.'),
          id: type('string').describe('Unique identifier for the article.'),
          'image_url?': type('string').describe("The article's image URL."),
          'insights?': type(
            type({
              sentiment: type("'positive' | 'neutral' | 'negative'").describe(
                'The sentiment of the insight.',
              ),
              sentiment_reasoning: type('string').describe('The reasoning behind the sentiment.'),
              ticker: type('string').describe('The ticker symbol associated with the insight.'),
            }),
          )
            .array()
            .describe('The insights related to the article.'),
          'keywords?': type('string[]').describe(
            'The keywords associated with the article (which will vary depending on\nthe publishing source).',
          ),
          published_utc: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
          ),
          publisher: type({
            'favicon_url?': type('string').describe("The publisher's homepage favicon URL."),
            homepage_url: type('string').describe("The publisher's homepage URL."),
            logo_url: type('string').describe("The publisher's logo URL."),
            name: type('string').describe("The publisher's name."),
          }).describe(
            "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
          ),
          tickers: type(
            type('string').describe('The exchange symbol that this item is traded under.'),
          )
            .array()
            .describe('The ticker symbols associated with the article.'),
          title: type('string').describe('The title of the news article.'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersHandler = defineHandler({
  query: {
    '~standard': type({
      'tickers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ status: type('string').describe("The status of this request's response.") }),
    ).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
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
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({ request_id: type('string').describe('A request id assigned by the server.') }),
      ),
    ).and(
      type({
        'ticker?': type({
          day: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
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
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            n: type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe('The most recent minute bar for this ticker.'),
          prevDay: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe("The previous day's bar for this ticker."),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          todaysChange: type('number').describe('The value of the change from the previous day.'),
          todaysChangePerc: type('number').describe(
            'The percentage change since the previous day.',
          ),
          updated: type('number.integer').describe('The last updated timestamp.'),
        }).describe('Contains the requested snapshot data for the specified ticker.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  response: {
    '~standard': type(type('string').describe("The status of this request's response.")).and(
      type({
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
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleGlobalMarketsCryptoDirectionHandler = defineHandler({
  param: { '~standard': type({ direction: "'gainers' | 'losers'" })['~standard'] },
  response: {
    '~standard': type(type('string').describe("The status of this request's response.")).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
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
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleGlobalMarketsForexTickersHandler = defineHandler({
  query: {
    '~standard': type({
      'tickers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ status: type('string').describe("The status of this request's response.") }),
    ).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe(
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            ),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastQuote: type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp of the quote.',
              ),
              x: type('number.integer').describe('The exchange ID on which this quote happened.'),
            }).describe('The most recent quote for this ticker.'),
            min: type({
              'c?': type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'h?': type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              'l?': type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              'o?': type('number').describe(
                'The open price for the symbol in the given time period.',
              ),
              't?': type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              'v?': type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe(
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleGlobalMarketsForexTickersTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({ request_id: type('string').describe('A request id assigned by the server.') }),
      ),
    ).and(
      type({
        'ticker?': type({
          day: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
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
            'c?': type('number').describe(
              'The close price for the symbol in the given time period.',
            ),
            'h?': type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            'l?': type('number').describe(
              'The lowest price for the symbol in the given time period.',
            ),
            'n?': type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            'o?': type('number').describe(
              'The open price for the symbol in the given time period.',
            ),
            't?': type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            'v?': type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
          }).describe('The most recent minute bar for this ticker.'),
          prevDay: type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe(
            "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
          ),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          todaysChange: type('number').describe('The value of the change from the previous day.'),
          todaysChangePerc: type('number').describe(
            'The percentage change since the previous day.',
          ),
          updated: type('number.integer').describe('The last updated timestamp.'),
        }).describe('Contains the requested snapshot data for the specified ticker.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleGlobalMarketsForexDirectionHandler = defineHandler({
  param: { '~standard': type({ direction: "'gainers' | 'losers'" })['~standard'] },
  response: {
    '~standard': type(
      type({ status: type('string').describe("The status of this request's response.") }),
    ).and(
      type({
        'tickers?': type(
          type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe(
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            ),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastQuote: type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp of the quote.',
              ),
              x: type('number.integer').describe('The exchange ID on which this quote happened.'),
            }).describe('The most recent quote for this ticker.'),
            min: type({
              'c?': type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'h?': type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              'l?': type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              'o?': type('number').describe(
                'The open price for the symbol in the given time period.',
              ),
              't?': type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              'v?': type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe(
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleUsMarketsStocksTickersHandler = defineHandler({
  query: {
    '~standard': type({
      'tickers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        status: type('string').describe("The status of this request's response."),
      }),
    ).and(
      type({
        'tickers?': type(
          type({
            'day?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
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
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              dav: type('string').describe(
                'The accumulated volume including fractional shares, respresented as a string.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            'prevDay?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            'ticker?': type('string').describe(
              'The exchange symbol that this item is traded under.',
            ),
            'todaysChange?': type('number').describe(
              'The value of the change from the previous day.',
            ),
            'todaysChangePerc?': type('number').describe(
              'The percentage change since the previous day.',
            ),
            'updated?': type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerHandler = defineHandler({
  param: { '~standard': type({ stocksTicker: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({ request_id: type('string').describe('A request id assigned by the server.') }),
      ),
    ).and(
      type({
        'ticker?': type({
          'day?': type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            'dv?': type('string').describe(
              'The volume including fractional shares, respresented as a string.',
            ),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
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
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            n: type('number.integer').describe(
              'The number of transactions in the aggregate window.',
            ),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe('The most recent minute bar for this ticker.'),
          'prevDay?': type({
            c: type('number').describe('The close price for the symbol in the given time period.'),
            h: type('number').describe(
              'The highest price for the symbol in the given time period.',
            ),
            l: type('number').describe('The lowest price for the symbol in the given time period.'),
            o: type('number').describe('The open price for the symbol in the given time period.'),
            'otc?': type('boolean').describe(
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            ),
            v: type('number').describe(
              'The trading volume of the symbol in the given time period.',
            ),
            vw: type('number').describe('The volume weighted average price.'),
          }).describe("The previous day's bar for this ticker."),
          'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
          'todaysChange?': type('number').describe(
            'The value of the change from the previous day.',
          ),
          'todaysChangePerc?': type('number').describe(
            'The percentage change since the previous day.',
          ),
          'updated?': type('number.integer').describe('The last updated timestamp.'),
        }).describe('Contains the requested snapshot data for the specified ticker.'),
      }),
    )['~standard'],
  },
})

export const getV2SnapshotLocaleUsMarketsStocksDirectionHandler = defineHandler({
  param: { '~standard': type({ direction: "'gainers' | 'losers'" })['~standard'] },
  query: {
    '~standard': type({
      'include_otc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ status: type('string').describe("The status of this request's response.") }),
    ).and(
      type({
        'tickers?': type(
          type({
            'day?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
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
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              dav: type('string').describe(
                'The accumulated volume including fractional shares, respresented as a string.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            'prevDay?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            'ticker?': type('string').describe(
              'The exchange symbol that this item is traded under.',
            ),
            'todaysChange?': type('number').describe(
              'The value of the change from the previous day.',
            ),
            'todaysChangePerc?': type('number').describe(
              'The percentage change since the previous day.',
            ),
            'updated?': type('number.integer').describe('The last updated timestamp.'),
          }),
        )
          .array()
          .describe('An array of snapshot data for the specified tickers.'),
      }),
    )['~standard'],
  },
})

export const getV2TicksStocksNbboTickerDateHandler = defineHandler({
  param: {
    '~standard': type({
      ticker: 'string',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'timestamp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timestampLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'db_latency?': type('number.integer').describe(
          'Latency in milliseconds for the query results from the database.',
        ),
        'results_count?': type('number.integer').describe(
          'The total number of results for this request.',
        ),
        'success?': type('boolean').describe(
          'Whether or not this query was executed successfully.',
        ),
        'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
      }),
    ).and(
      type({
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
      }),
    )['~standard'],
  },
})

export const getV2TicksStocksTradesTickerDateHandler = defineHandler({
  param: {
    '~standard': type({
      ticker: 'string',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'timestamp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timestampLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'db_latency?': type('number.integer').describe(
          'Latency in milliseconds for the query results from the database.',
        ),
        'results_count?': type('number.integer').describe(
          'The total number of results for this request.',
        ),
        'success?': type('boolean').describe(
          'Whether or not this query was executed successfully.',
        ),
        'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
      }),
    ).and(
      type({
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
      }),
    )['~standard'],
  },
})

export const getV3QuotesFxTickerHandler = defineHandler({
  param: { '~standard': type({ fxTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': "'timestamp'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
          'ask_price?': type('number').describe('The ask price.'),
          'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
          'bid_price?': type('number').describe('The bid price.'),
          participant_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
            ),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3QuotesOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': "'timestamp'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
          'ask_price?': type('number').describe('The ask price.'),
          'ask_size?': type('number').describe(
            'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
          ),
          'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
          'bid_price?': type('number').describe('The bid price.'),
          'bid_size?': type('number').describe(
            'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
          ),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          sip_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
            ),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3QuotesStockTickerHandler = defineHandler({
  param: { '~standard': type({ stockTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': "'timestamp'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
          'ask_price?': type('number').describe('The ask price.'),
          'ask_size?': type('number').describe(
            'The ask size. This represents the number of shares sellers are offering at the given ask price.',
          ),
          'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
          'bid_price?': type('number').describe('The bid price.'),
          'bid_size?': type('number').describe(
            'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
          ),
          'conditions?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          'indicators?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The indicator code.',
            ),
          )
            .array()
            .describe(
              'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
            ),
          participant_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            ),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
            ),
          sip_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
            ),
          'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
          'trf_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
            ),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceConditionsHandler = defineHandler({
  query: {
    '~standard': type({
      'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx'").describe(
        'An identifier for a group of similar financial instruments.',
      ),
      'data_type?': type("'trade' | 'bbo' | 'nbbo'").describe(
        'The type of financial data represented by a data model.',
      ),
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('An identifier used by Massive for this condition. Unique per data type.'),
      'sip?': type("'CTA' | 'UTP' | 'OPRA'").describe('One of the SIPs.'),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': "'asset_class' | 'id' | 'type' | 'name' | 'data_types' | 'legacy'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number.integer').describe('The total number of results for this request.'),
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request ID assigned by the server.'),
      results: type(
        type({
          'abbreviation?': type('string').describe(
            'A commonly-used abbreviation for this condition.',
          ),
          asset_class: type("'stocks' | 'options' | 'crypto' | 'fx'").describe(
            'An identifier for a group of similar financial instruments.',
          ),
          data_types: type(
            type("'trade' | 'bbo' | 'nbbo'").describe(
              'The type of financial data represented by a data model.',
            ),
          )
            .array()
            .describe('Data types that this condition applies to.'),
          'description?': type('string').describe(
            'A short description of the semantics of this condition.',
          ),
          'exchange?': type('number.integer').describe(
            'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
          ),
          id: type('number.integer').describe(
            'An identifier used by Massive for this condition. Unique per data type.',
          ),
          'legacy?': type('boolean').describe(
            "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
          ),
          name: type('string').describe('The name of this condition.'),
          sip_mapping: type({
            'CTA?': type('string').describe(
              'Condition code from the Consolidated Tape Association (CTA).',
            ),
            'OPRA?': type('string').describe(
              'Condition code from the Options Price Reporting Authority (OPRA).',
            ),
            'UTP?': type('string').describe('Condition code from UTP Plan (UTP).'),
          }).describe(
            'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
          ),
          type: type(
            "'sale_condition' | 'quote_condition' | 'sip_generated_flag' | 'financial_status_indicator' | 'short_sale_restriction_indicator' | 'settlement_condition' | 'market_condition' | 'trade_thru_exempt'",
          ).describe('An identifier for a collection of related conditions.'),
          'update_rules?': type({
            consolidated: type({
              updates_high_low: type('boolean').describe(
                'Whether or not trades with this condition update the high/low.',
              ),
              updates_open_close: type('boolean').describe(
                'Whether or not trades with this condition update the open/close.',
              ),
              updates_volume: type('boolean').describe(
                'Whether or not trades with this condition update the volume.',
              ),
            }).describe('Describes aggregation rules on a consolidated (all exchanges) basis.'),
            market_center: type({
              updates_high_low: type('boolean').describe(
                'Whether or not trades with this condition update the high/low.',
              ),
              updates_open_close: type('boolean').describe(
                'Whether or not trades with this condition update the open/close.',
              ),
              updates_volume: type('boolean').describe(
                'Whether or not trades with this condition update the volume.',
              ),
            }).describe('Describes aggregation rules on a per-market-center basis.'),
          }).describe('A list of aggregation rules.'),
        }).describe(
          'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
        ),
      )
        .array()
        .describe('An array of conditions that match your query.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceDividendsHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'ex_dividend_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'declaration_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'pay_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'frequency?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 12 | 24 | 52'),
      'cash_amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'dividend_type?': type("'CD' | 'SC' | 'LT' | 'ST'").describe(
        'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
      ),
      'ticker.gte?': 'string',
      'ticker.gt?': 'string',
      'ticker.lte?': 'string',
      'ticker.lt?': 'string',
      'ex_dividend_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ex_dividend_date.gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ex_dividend_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ex_dividend_date.lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'record_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'record_date.gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'record_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'record_date.lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'declaration_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'declaration_date.gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'declaration_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'declaration_date.lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'pay_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'pay_date.gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'pay_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'pay_date.lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cash_amount.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash_amount.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash_amount.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cash_amount.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?':
        "'ex_dividend_date' | 'pay_date' | 'declaration_date' | 'record_date' | 'cash_amount' | 'ticker'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          cash_amount: type('number').describe('The cash amount of the dividend per share owned.'),
          'currency?': type('string').describe('The currency in which the dividend is paid.'),
          'declaration_date?': type('string').describe('The date that the dividend was announced.'),
          dividend_type: type("'CD' | 'SC' | 'LT' | 'ST'").describe(
            'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
          ),
          ex_dividend_date: type('string').describe(
            'The date that the stock first trades without the dividend, determined by the exchange.',
          ),
          frequency: type('number.integer').describe(
            'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
          ),
          id: type('string').describe('The unique identifier of the dividend.'),
          'pay_date?': type('string').describe('The date that the dividend is paid out.'),
          'record_date?': type('string').describe(
            'The date that the stock must be held to receive the dividend, set by the company.',
          ),
          ticker: type('string').describe('The ticker symbol of the dividend.'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
    }).describe('A list of dividends.')['~standard'],
  },
})

export const getV3ReferenceExchangesHandler = defineHandler({
  query: {
    '~standard': type({
      'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx' | 'futures'").describe(
        'An identifier for a group of similar financial instruments.',
      ),
      'locale?': type("'us' | 'global'").describe('An identifier for a geographical location.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe('The total number of results for this request.'),
      request_id: type('string').describe('A request ID assigned by the server.'),
      'results?': type(
        type({
          'acronym?': type('string').describe('A commonly used abbreviation for this exchange.'),
          asset_class: type("'stocks' | 'options' | 'crypto' | 'fx' | 'futures'").describe(
            'An identifier for a group of similar financial instruments.',
          ),
          id: type('number.integer').describe(
            'A unique identifier used by Massive for this exchange.',
          ),
          locale: type("'us' | 'global'").describe('An identifier for a geographical location.'),
          'mic?': type('string').describe(
            'The Market Identifier Code of this exchange (see ISO 10383).',
          ),
          name: type('string').describe('Name of this exchange.'),
          'operating_mic?': type('string').describe(
            'The MIC of the entity that operates this exchange.',
          ),
          'participant_id?': type('string').describe(
            "The ID used by SIP's to represent this exchange.",
          ),
          type: type("'exchange' | 'TRF' | 'SIP'").describe('Represents the type of exchange.'),
          'url?': type('string').describe("A link to this exchange's website, if one exists."),
        }).describe('An entity that reports trades.'),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceOptionsContractsHandler = defineHandler({
  query: {
    '~standard': type({
      'underlying_ticker?': 'string',
      'ticker?': 'string',
      'contract_type?': "'call' | 'put'",
      'expiration_date?': 'string',
      'as_of?': 'string',
      'strike_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'underlying_ticker.gte?': 'string',
      'underlying_ticker.gt?': 'string',
      'underlying_ticker.lte?': 'string',
      'underlying_ticker.lt?': 'string',
      'expiration_date.gte?': 'string',
      'expiration_date.gt?': 'string',
      'expiration_date.lte?': 'string',
      'expiration_date.lt?': 'string',
      'strike_price.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': "'ticker' | 'underlying_ticker' | 'expiration_date' | 'strike_price'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'additional_underlyings?': type(
            type({
              'amount?': type('number').describe(
                'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
              ),
              'type?': type('string').describe(
                'The type of the additional underlying asset, either equity or currency.',
              ),
              'underlying?': type('string').describe(
                'The name of the additional underlying asset.',
              ),
            }),
          )
            .array()
            .describe(
              'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
            ),
          'cfi?': type('string').describe(
            'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
          ),
          'company_ticker?': type('string').describe(
            'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
          ),
          'contract_type?': type('string').describe(
            'The type of contract. Can be "put", "call", or in some rare cases, "other".',
          ),
          'correction?': type('number.integer').describe(
            'The correction number for this option contract.',
          ),
          'exercise_style?': type("'american' | 'european' | 'bermudan'").describe(
            'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
          ),
          'expiration_date?': type('string').describe(
            "The contract's expiration date in YYYY-MM-DD format.",
          ),
          'metric?': type('string').describe(
            'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
          ),
          'primary_exchange?': type('string').describe(
            'The MIC code of the primary exchange that this contract is listed on.',
          ),
          'report_time?': type("'AM' | 'PM'").describe(
            'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
          ),
          'reporting_period?': type('string').describe(
            'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
          ),
          'scale?': type('number.integer').describe(
            'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
          ),
          'shares_per_contract?': type('number').describe(
            'The number of shares per contract for this contract.',
          ),
          'strike_price?': type('number').describe('The strike price of the option contract.'),
          'ticker?': type('string').describe('The ticker for the option contract.'),
          'type?': type("'standard' | 'binary'").describe(
            'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
          ),
          'underlying_ticker?': type('string').describe(
            'The underlying ticker that the option contract relates to.',
          ),
          'underlying_type?': type("'kpi' | 'equity'").describe(
            'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
          ),
        }).describe('Contains the requested data for the specified options contract.'),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceOptionsContractsOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ options_ticker: 'string' })['~standard'] },
  query: { '~standard': type({ 'as_of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type({
        'additional_underlyings?': type(
          type({
            'amount?': type('number').describe(
              'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
            ),
            'type?': type('string').describe(
              'The type of the additional underlying asset, either equity or currency.',
            ),
            'underlying?': type('string').describe('The name of the additional underlying asset.'),
          }),
        )
          .array()
          .describe(
            'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
          ),
        'cfi?': type('string').describe(
          'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
        ),
        'company_ticker?': type('string').describe(
          'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
        ),
        'contract_type?': type('string').describe(
          'The type of contract. Can be "put", "call", or in some rare cases, "other".',
        ),
        'correction?': type('number.integer').describe(
          'The correction number for this option contract.',
        ),
        'exercise_style?': type("'american' | 'european' | 'bermudan'").describe(
          'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
        ),
        'expiration_date?': type('string').describe(
          "The contract's expiration date in YYYY-MM-DD format.",
        ),
        'metric?': type('string').describe(
          'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
        ),
        'primary_exchange?': type('string').describe(
          'The MIC code of the primary exchange that this contract is listed on.',
        ),
        'report_time?': type("'AM' | 'PM'").describe(
          'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
        ),
        'reporting_period?': type('string').describe(
          'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
        ),
        'scale?': type('number.integer').describe(
          'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
        ),
        'shares_per_contract?': type('number').describe(
          'The number of shares per contract for this contract.',
        ),
        'strike_price?': type('number').describe('The strike price of the option contract.'),
        'ticker?': type('string').describe('The ticker for the option contract.'),
        'type?': type("'standard' | 'binary'").describe(
          'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
        ),
        'underlying_ticker?': type('string').describe(
          'The underlying ticker that the option contract relates to.',
        ),
        'underlying_type?': type("'kpi' | 'equity'").describe(
          'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
        ),
      }).describe('Contains the requested data for the specified options contract.'),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceSplitsHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'execution_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'reverse_split?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
      'ticker.gte?': 'string',
      'ticker.gt?': 'string',
      'ticker.lte?': 'string',
      'ticker.lt?': 'string',
      'execution_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'execution_date.gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'execution_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'execution_date.lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': "'execution_date' | 'ticker'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          execution_date: type('string').describe(
            'The execution date of the stock split. On this date the stock split was applied.',
          ),
          id: type('string').describe('The unique identifier for this stock split.'),
          split_from: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
            ),
          split_to: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
            ),
          ticker: type('string').describe('The ticker symbol of the stock split.'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceTickersHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'type?': type.enumerated(
        'CS',
        'ADRC',
        'ADRP',
        'ADRR',
        'UNIT',
        'RIGHT',
        'PFD',
        'FUND',
        'SP',
        'WARRANT',
        'INDEX',
        'ETF',
        'ETN',
        'OS',
        'GDR',
        'OTHER',
        'NYRS',
        'AGEN',
        'EQLK',
        'BOND',
        'ADRW',
        'BASKET',
        'LT',
      ),
      'market?': "'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'",
      'exchange?': 'string',
      'cusip?': 'string',
      'cik?': 'string',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'search?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ticker.gte?': 'string',
      'ticker.gt?': 'string',
      'ticker.lte?': 'string',
      'ticker.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?':
        "'ticker' | 'name' | 'market' | 'locale' | 'primary_exchange' | 'type' | 'currency_symbol' | 'currency_name' | 'base_currency_symbol' | 'base_currency_name' | 'cik' | 'composite_figi' | 'share_class_figi' | 'last_updated_utc' | 'delisted_utc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe('The total number of results for this request.'),
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'active?': type('boolean').describe(
            'Whether or not the asset is actively traded. False means the asset has been delisted.',
          ),
          'base_currency_name?': type('string').describe(
            'The name of the currency that this asset is priced against.',
          ),
          'base_currency_symbol?': type('string').describe(
            'The ISO 4217 code of the currency that this asset is priced against.',
          ),
          'cik?': type('string').describe(
            'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
          ),
          'composite_figi?': type('string').describe(
            'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          ),
          'currency_name?': type('string').describe(
            'The name of the currency that this asset is traded with.',
          ),
          'currency_symbol?': type('string').describe(
            'The ISO 4217 code of the currency that this asset is traded with.',
          ),
          'delisted_utc?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The last date that the asset was traded.'),
          'last_updated_utc?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The information is accurate up to this time.'),
          locale: type("'us' | 'global'").describe('The locale of the asset.'),
          market: type("'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'").describe(
            'The market type of the asset.',
          ),
          name: type('string').describe(
            'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
          ),
          'primary_exchange?': type('string').describe(
            'The ISO code of the primary listing exchange for this asset.',
          ),
          'share_class_figi?': type('string').describe(
            'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          ),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          'type?': type('string').describe(
            'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
          ),
        }),
      )
        .array()
        .describe(
          'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
        ),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceTickersTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx' | 'indices'").describe(
        'An identifier for a group of similar financial instruments.',
      ),
      'locale?': type("'us' | 'global'").describe('An identifier for a geographical location.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe('The total number of results for this request.'),
      request_id: type('string').describe('A request ID assigned by the server.'),
      'results?': type(
        type({
          asset_class: type("'stocks' | 'options' | 'crypto' | 'fx' | 'indices'").describe(
            'An identifier for a group of similar financial instruments.',
          ),
          code: type('string').describe('A code used by Massive to refer to this ticker type.'),
          description: type('string').describe('A short description of this ticker type.'),
          locale: type("'us' | 'global'").describe('An identifier for a geographical location.'),
        }).describe('Describes the type of financial instrument represented by a ticker.'),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3ReferenceTickersTickerHandler = defineHandler({
  param: { '~standard': type({ ticker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe('The total number of results for this request.'),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type({
        active: type('boolean').describe(
          'Whether or not the asset is actively traded. False means the asset has been delisted.',
        ),
        'address?': type({
          'address1?': type('string').describe(
            "The first line of the company's headquarters address.",
          ),
          'address2?': type('string').describe(
            "The second line of the company's headquarters address, if applicable.",
          ),
          'city?': type('string').describe("The city of the company's headquarters address."),
          'postal_code?': type('string').describe(
            "The postal code of the company's headquarters address.",
          ),
          'state?': type('string').describe("The state of the company's headquarters address."),
        }).describe('Company headquarters address details.'),
        'branding?': type({
          'icon_url?': type('string').describe(
            "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
          ),
          'logo_url?': type('string').describe(
            'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
          ),
        }).describe('Provides URLs aiding in visual identification.'),
        'cik?': type('string').describe(
          'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
        ),
        'composite_figi?': type('string').describe(
          'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
        ),
        currency_name: type('string').describe(
          'The name of the currency that this asset is traded with.',
        ),
        'delisted_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The last date that the asset was traded.'),
        'description?': type('string').describe(
          'A description of the company and what they do/offer.',
        ),
        'homepage_url?': type('string').describe("The URL of the company's website homepage."),
        'list_date?': type('string').describe(
          "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
        ),
        locale: type("'us' | 'global'").describe('The locale of the asset.'),
        market: type("'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'").describe(
          'The market type of the asset.',
        ),
        'market_cap?': type('number').describe(
          'The most recent close price of the ticker multiplied by weighted outstanding shares.',
        ),
        name: type('string').describe(
          'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
        ),
        'phone_number?': type('string').describe(
          'The phone number for the company behind this ticker.',
        ),
        'primary_exchange?': type('string').describe(
          'The ISO code of the primary listing exchange for this asset.',
        ),
        'round_lot?': type('number').describe('Round lot size of this security.'),
        'share_class_figi?': type('string').describe(
          'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
        ),
        'share_class_shares_outstanding?': type('number').describe(
          'The recorded number of outstanding shares for this particular share class.',
        ),
        'sic_code?': type('string').describe(
          'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
        ),
        'sic_description?': type('string').describe("A description of this ticker's SIC code."),
        ticker: type('string').describe('The exchange symbol that this item is traded under.'),
        'ticker_root?': type('string').describe(
          'The root of a specified ticker. For example, the root of BRK.A is BRK.',
        ),
        'ticker_suffix?': type('string').describe(
          'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
        ),
        'total_employees?': type('number').describe(
          'The approximate number of employees for the company.',
        ),
        'type?': type('string').describe(
          'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
        ),
        'weighted_shares_outstanding?': type('number').describe(
          'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
        ),
      }).describe('Ticker with details.'),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3SnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'type?': "'stocks' | 'options' | 'crypto' | 'fx' | 'indices'",
      'ticker.gte?': 'string',
      'ticker.gt?': 'string',
      'ticker.lte?': 'string',
      'ticker.lt?': 'string',
      'ticker.any_of?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'sort?': "'ticker'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'break_even_price?': type('number').describe(
            'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
          ),
          'details?': type({
            contract_type: type("'put' | 'call' | 'other'").describe(
              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
            ),
            exercise_style: type("'american' | 'european' | 'bermudan'").describe(
              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
            ),
            expiration_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The contract's expiration date in YYYY-MM-DD format."),
            shares_per_contract: type('number').describe(
              'The number of shares per contract for this contract.',
            ),
            strike_price: type('number').describe('The strike price of the option contract.'),
          }).describe('The details for this contract.'),
          'error?': type('string').describe('The error while looking for this ticker.'),
          'fmv?': type('number').describe(
            'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          ),
          'fmv_last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
            ),
          'greeks?': type({
            delta: type('number').describe(
              "The change in the option's price per $0.01 increment in the price of the underlying asset.",
            ),
            gamma: type('number').describe(
              'The change in delta per $0.01 change in the price of the underlying asset.',
            ),
            theta: type('number').describe("The change in the option's price per day."),
            vega: type('number').describe(
              "The change in the option's price per 1% increment in volatility.",
            ),
          }).describe(
            'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
          ),
          'implied_volatility?': type('number').describe(
            "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
          ),
          'last_minute?': type({
            close: type('number').describe('The closing value for the minute aggreate.'),
            'decimal_volume?': type('string').describe(
              'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
            ),
            high: type('number').describe('The highest value for the minute aggregate.'),
            low: type('number').describe('The lowest value for the minute aggregate.'),
            open: type('number').describe('The open value for the minute aggregate.'),
            transactions: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The number of transactions that took place within the minute aggregate.'),
            volume: type('number').describe('The trading volume for the minute aggregate.'),
            vwap: type('number').describe(
              'The trading volume weighted average price for the minute aggregate.',
            ),
          }).describe('The most recent minute aggregate for this stock.'),
          'last_quote?': type({
            ask: type('number').describe('The ask price.'),
            'ask_exchange?': type('number.integer').describe(
              'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'ask_size?': type('number').describe(
              'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
            ),
            bid: type('number').describe('The bid price.'),
            'bid_exchange?': type('number.integer').describe(
              'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'bid_size?': type('number').describe(
              'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
            ),
            last_updated: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'midpoint?': type('number').describe('The average of the bid and ask price.'),
            timeframe: type("'DELAYED' | 'REAL-TIME'").describe('The time relevance of the data.'),
          }).describe(
            'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
          ),
          'last_trade?': type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
              ),
            'decimal_size?': type('string').describe(
              'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
            ),
            'exchange?': type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'id?': type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
            ),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
            'sip_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The size of a trade (also known as volume).',
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
          }).describe(
            'The most recent quote for this contract. This is only returned if your current plan includes trades.',
          ),
          'last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The nanosecond timestamp of when this information was updated.'),
          'market_status?': type('string').describe(
            'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
          ),
          'message?': type('string').describe('The error message while looking for this ticker.'),
          'name?': type('string').describe('The name of this contract.'),
          'open_interest?': type('number').describe(
            'The quantity of this contract held at the end of the last trading day.',
          ),
          'session?': type({
            'change?': type('number').describe(
              'The value of the price change for the asset from the previous trading day.',
            ),
            'change_percent?': type('number').describe(
              'The percent of the price change for the asset from the previous trading day.',
            ),
            'close?': type('number').describe('The closing price of the asset for the day.'),
            'decimal_volume?': type('string').describe(
              'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
            ),
            'early_trading_change?': type('number').describe(
              "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
            ),
            'early_trading_change_percent?': type('number').describe(
              "Today's early trading change as a percentage of `previous_close`.",
            ),
            'high?': type('number').describe('The highest price of the asset for the day.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
              ),
            'late_trading_change?': type('number').describe(
              "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
            ),
            'late_trading_change_percent?': type('number').describe(
              "Today's late trading change as a percentage of today's `close`.",
            ),
            'low?': type('number').describe('The lowest price of the asset for the day.'),
            'open?': type('number').describe('The open price of the asset for the day.'),
            'overnight_trading_change?': type('number').describe(
              "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
            ),
            'overnight_trading_change_percent?': type('number').describe(
              "Today's overnight trading change as a percentage of `previous_close`.",
            ),
            'previous_close?': type('number').describe(
              "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
            ),
            'price?': type('number').describe(
              'The price of the most recent trade or bid price for this asset.',
            ),
            'regular_trading_change?': type('number').describe(
              "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
            ),
            'regular_trading_change_percent?': type('number').describe(
              "Today's regular trading change as a percentage of `previous_close`.",
            ),
            'volume?': type('number').describe(
              'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
            ),
            'vwap?': type('number').describe(
              "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
            ),
          }).describe(
            "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
          ),
          ticker: type('string').describe('The ticker symbol for the asset.'),
          'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe('The time relevance of the data.'),
          'type?': type("'stocks' | 'options' | 'fx' | 'crypto' | 'indices'").describe(
            'The asset class for this ticker.',
          ),
          'underlying_asset?': type({
            change_to_break_even: type('number').describe(
              'The change in price for the contract to break even.',
            ),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'price?': type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
            ),
            ticker: type('string').describe(
              "The ticker symbol for the contract's underlying asset.",
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'value?': type('number').describe('The value of the underlying index.'),
          }).describe(
            'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
          ),
          'value?': type('number').describe('Value of Index.'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3SnapshotIndicesHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker.any_of?': 'string',
      'ticker?': 'string',
      'ticker.gte?': 'string',
      'ticker.gt?': 'string',
      'ticker.lte?': 'string',
      'ticker.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'sort?': "'ticker'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'error?': type('string').describe('The error while looking for this ticker.'),
          'last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The nanosecond timestamp of when this information was updated.'),
          'market_status?': type('string').describe(
            'The market status for the market that trades this ticker.',
          ),
          'message?': type('string').describe('The error message while looking for this ticker.'),
          'name?': type('string').describe('Name of Index.'),
          'session?': type({
            'change?': type('number').describe(
              'The value of the change for the index from the previous trading day.',
            ),
            'change_percent?': type('number').describe(
              'The percent of the change for the index from the previous trading day.',
            ),
            'close?': type('number').describe('The closing value for the index of the day.'),
            'high?': type('number').describe('The highest value for the index of the day.'),
            'low?': type('number').describe('The lowest value for the index of the day.'),
            'open?': type('number').describe('The open value for the index of the day.'),
            'previous_close?': type('number').describe(
              'The closing value for the index of previous trading day.',
            ),
          }).describe(
            'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
          ),
          ticker: type('string').describe('Ticker of asset queried.'),
          'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe('The time relevance of the data.'),
          'type?': type("'indices'").describe('The indices market.'),
          'value?': type('number').describe('Value of Index.'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3SnapshotOptionsUnderlyingAssetHandler = defineHandler({
  param: { '~standard': type({ underlyingAsset: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'strike_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'expiration_date?': 'string',
      'contract_type?': "'call' | 'put'",
      'strike_price.gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price.lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'expiration_date.gte?': 'string',
      'expiration_date.gt?': 'string',
      'expiration_date.lte?': 'string',
      'expiration_date.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'sort?': "'ticker' | 'expiration_date' | 'strike_price'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          break_even_price: type('number').describe(
            'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
          ),
          day: type({
            change: type('number').describe(
              'The value of the price change for the contract from the previous trading day.',
            ),
            change_percent: type('number').describe(
              'The percent of the price change for the contract from the previous trading day.',
            ),
            close: type('number').describe('The closing price for the contract of the day.'),
            high: type('number').describe('The highest price for the contract of the day.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            low: type('number').describe('The lowest price for the contract of the day.'),
            open: type('number').describe('The open price for the contract of the day.'),
            previous_close: type('number').describe(
              'The closing price for the contract of previous trading day.',
            ),
            volume: type('number').describe('The trading volume for the contract of the day.'),
            vwap: type('number').describe(
              'The trading volume weighted average price for the contract of the day.',
            ),
          }).describe('The most recent daily bar for this contract.'),
          details: type({
            contract_type: type("'put' | 'call' | 'other'").describe(
              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
            ),
            exercise_style: type("'american' | 'european' | 'bermudan'").describe(
              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
            ),
            expiration_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The contract's expiration date in YYYY-MM-DD format."),
            shares_per_contract: type('number').describe(
              'The number of shares per contract for this contract.',
            ),
            strike_price: type('number').describe('The strike price of the option contract.'),
            ticker: type('string').describe('The ticker symbol for the asset.'),
          }).describe('The details for this contract.'),
          'fmv?': type('number').describe(
            'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          ),
          'fmv_last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
            ),
          'greeks?': type({
            delta: type('number').describe(
              "The change in the option's price per $0.01 increment in the price of the underlying asset.",
            ),
            gamma: type('number').describe(
              'The change in delta per $0.01 change in the price of the underlying asset.',
            ),
            theta: type('number').describe("The change in the option's price per day."),
            vega: type('number').describe(
              "The change in the option's price per 1% increment in volatility.",
            ),
          }).describe(
            'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
          ),
          'implied_volatility?': type('number').describe(
            "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
          ),
          last_quote: type({
            ask: type('number').describe('The ask price.'),
            'ask_exchange?': type('number').describe(
              'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            ask_size: type('number').describe('The ask size.'),
            bid: type('number').describe('The bid price.'),
            'bid_exchange?': type('number').describe(
              'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            bid_size: type('number').describe('The bid size.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            midpoint: type('number').describe('The average of the bid and ask price.'),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
          }).describe(
            'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
          ),
          'last_trade?': type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The size of a trade (also known as volume).',
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
          }).describe(
            'The most recent trade for this contract. This is only returned if your current plan includes trades.',
          ),
          open_interest: type('number').describe(
            'The quantity of this contract held at the end of the last trading day.',
          ),
          underlying_asset: type({
            change_to_break_even: type('number').describe(
              'The change in price for the contract to break even.',
            ),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'price?': type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
            ),
            ticker: type('string').describe(
              "The ticker symbol for the contract's underlying asset.",
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'value?': type('number').describe('The value of the underlying index.'),
          }).describe(
            'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
          ),
        }).describe('Contains the requested snapshot data for the specified contract.'),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3SnapshotOptionsUnderlyingAssetOptionContractHandler = defineHandler({
  param: {
    '~standard': type({ underlyingAsset: 'string', optionContract: 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      'results?': type({
        break_even_price: type('number').describe(
          'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
        ),
        day: type({
          change: type('number').describe(
            'The value of the price change for the contract from the previous trading day.',
          ),
          change_percent: type('number').describe(
            'The percent of the price change for the contract from the previous trading day.',
          ),
          close: type('number').describe('The closing price for the contract of the day.'),
          high: type('number').describe('The highest price for the contract of the day.'),
          'last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The nanosecond timestamp of when this information was updated.'),
          low: type('number').describe('The lowest price for the contract of the day.'),
          open: type('number').describe('The open price for the contract of the day.'),
          previous_close: type('number').describe(
            'The closing price for the contract of previous trading day.',
          ),
          volume: type('number').describe('The trading volume for the contract of the day.'),
          vwap: type('number').describe(
            'The trading volume weighted average price for the contract of the day.',
          ),
        }).describe('The most recent daily bar for this contract.'),
        details: type({
          contract_type: type("'put' | 'call' | 'other'").describe(
            'The type of contract. Can be "put", "call", or in some rare cases, "other".',
          ),
          exercise_style: type("'american' | 'european' | 'bermudan'").describe(
            'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
          ),
          expiration_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The contract's expiration date in YYYY-MM-DD format."),
          shares_per_contract: type('number').describe(
            'The number of shares per contract for this contract.',
          ),
          strike_price: type('number').describe('The strike price of the option contract.'),
          ticker: type('string').describe('The ticker symbol for the asset.'),
        }).describe('The details for this contract.'),
        'fmv?': type('number').describe(
          'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
        ),
        'fmv_last_updated?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
          ),
        'greeks?': type({
          delta: type('number').describe(
            "The change in the option's price per $0.01 increment in the price of the underlying asset.",
          ),
          gamma: type('number').describe(
            'The change in delta per $0.01 change in the price of the underlying asset.',
          ),
          theta: type('number').describe("The change in the option's price per day."),
          vega: type('number').describe(
            "The change in the option's price per 1% increment in volatility.",
          ),
        }).describe(
          'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
        ),
        'implied_volatility?': type('number').describe(
          "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
        ),
        last_quote: type({
          ask: type('number').describe('The ask price.'),
          'ask_exchange?': type('number').describe(
            'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          ask_size: type('number').describe('The ask size.'),
          bid: type('number').describe('The bid price.'),
          'bid_exchange?': type('number').describe(
            'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          bid_size: type('number').describe('The bid size.'),
          'last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The nanosecond timestamp of when this information was updated.'),
          midpoint: type('number').describe('The average of the bid and ask price.'),
          'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe('The time relevance of the data.'),
        }).describe(
          'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
        ),
        'last_trade?': type({
          'conditions?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            ),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          price: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          sip_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            ),
          size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The size of a trade (also known as volume).',
          ),
          'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe('The time relevance of the data.'),
        }).describe(
          'The most recent trade for this contract. This is only returned if your current plan includes trades.',
        ),
        open_interest: type('number').describe(
          'The quantity of this contract held at the end of the last trading day.',
        ),
        underlying_asset: type({
          change_to_break_even: type('number').describe(
            'The change in price for the contract to break even.',
          ),
          'last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The nanosecond timestamp of when this information was updated.'),
          'price?': type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
          ),
          ticker: type('string').describe("The ticker symbol for the contract's underlying asset."),
          'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe('The time relevance of the data.'),
          'value?': type('number').describe('The value of the underlying index.'),
        }).describe(
          'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
        ),
      }).describe('Contains the requested snapshot data for the specified contract.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3TradesCryptoTickerHandler = defineHandler({
  param: { '~standard': type({ cryptoTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': "'timestamp'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'conditions?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            ),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          'id?': type('string').describe(
            'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
          ),
          'participant_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
            ),
          price: type('number').describe(
            'The price of the trade in the base currency of the crypto pair.',
          ),
          'received_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy timestamp of when the tick was received by Massive.',
            ),
          size: type('number').describe('The size of a trade (also known as volume).'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3TradesOptionsTickerHandler = defineHandler({
  param: { '~standard': type({ optionsTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': "'timestamp'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'conditions?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            ),
          'correction?': type('number.integer').describe('The trade correction indicator.'),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          'id?': type('string').describe(
            'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
          ),
          'participant_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
            ),
          price: type('number').describe(
            'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
          ),
          'sequence_number?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
            ),
          sip_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            ),
          size: type('number').describe('The size of a trade (also known as volume).'),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getV3TradesStockTickerHandler = defineHandler({
  param: { '~standard': type({ stockTicker: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timestamp?': 'string',
      'timestamp.gte?': 'string',
      'timestamp.gt?': 'string',
      'timestamp.lte?': 'string',
      'timestamp.lt?': 'string',
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': "'timestamp'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'conditions?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          'correction?': type('number.integer').describe('The trade correction indicator.'),
          decimal_size: type('string').describe(
            'The size of the trade including the fractional component. This is represented as a decimal string.',
          ),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          id: type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          ),
          'participant_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
            ),
          price: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          sequence_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
            ),
          sip_timestamp: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            ),
          size: type('number').describe('The size of a trade (also known as volume).'),
          'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
          'trf_id?': type('number.integer').describe(
            'The ID for the Trade Reporting Facility where the trade took place.',
          ),
          'trf_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
            ),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      status: type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getVXReferenceIposHandler = defineHandler({
  query: {
    '~standard': type({
      'ticker?': 'string',
      'us_code?': 'string',
      'isin?': 'string',
      'listing_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ipo_status?':
        "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
      'listing_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'listing_date.gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'listing_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'listing_date.lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'sort?': type.enumerated(
        'listing_date',
        'ticker',
        'last_updated',
        'security_type',
        'issuer_name',
        'currency_code',
        'isin',
        'us_code',
        'final_issue_price',
        'min_shares_offered',
        'max_shares_offered',
        'lowest_offer_price',
        'highest_offer_price',
        'total_offer_size',
        'shares_outstanding',
        'primary_exchange',
        'lot_size',
        'security_description',
        'ipo_status',
        'announced_date',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page of data.',
      ),
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type(
        type({
          'announced_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date when the IPO event was announced.'),
          'currency_code?': type('string').describe('Underlying currency of the security.'),
          'final_issue_price?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The price set by the company and its underwriters before the IPO goes live.',
            ),
          'highest_offer_price?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The highest price within the IPO price range that the company might use to price the shares.',
            ),
          ipo_status: type(
            "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
          ).describe(
            'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
          ),
          'isin?': type('string').describe(
            'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
          ),
          issuer_name: type('string').describe('Name of issuer.'),
          last_updated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date when the IPO event was last modified.'),
          'listing_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('First trading date for the newly listed entity.'),
          'lot_size?': type('number').describe(
            'The minimum number of shares that can be bought or sold in a single transaction.',
          ),
          'lowest_offer_price?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
            ),
          'max_shares_offered?': type('number').describe(
            'The upper limit of the shares that the company is offering to investors.',
          ),
          'min_shares_offered?': type('number').describe(
            'The lower limit of shares that the company is willing to sell in the IPO.',
          ),
          'primary_exchange?': type('string').describe(
            'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
          ),
          'security_description?': type('string').describe('Description of the security.'),
          security_type: type('string').describe(
            'The classification of the stock. For example, "CS" stands for Common Stock.',
          ),
          'shares_outstanding?': type('number').describe(
            'The total number of shares that the company has issued and are held by investors.',
          ),
          ticker: type('string').describe('The ticker symbol of the IPO event.'),
          'total_offer_size?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The total amount raised by the company for IPO.'),
          'us_code?': type('string').describe(
            'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
          ),
        }),
      )
        .array()
        .describe('An array of results containing the requested data.'),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})

export const getVXReferenceTickersIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'types?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'request_id?': type('string').describe('A request id assigned by the server.'),
      'results?': type({
        'events?': type(
          type({
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date the event took place'),
            event_type: type('string').describe('The type of historical event for the asset'),
            'ticker_change?': type({
              'ticker?': type('string').describe('A ticker symbol'),
            }).describe('Details about a ticker change'),
          }),
        )
          .array()
          .describe('An array of event containing the requested data.'),
        'name?': type('string').describe('The name of the asset.'),
      }).describe('Contains the requested event data for the specified ticker.'),
      'status?': type('string').describe("The status of this request's response."),
    })['~standard'],
  },
})
