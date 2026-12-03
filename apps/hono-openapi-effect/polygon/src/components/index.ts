import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AdjustedSchema = Schema.Boolean.annotate({
  description: 'Whether or not this response was adjusted for splits.',
}).annotate({ identifier: 'Adjusted' })

export type Adjusted = Schema.Schema.Type<typeof AdjustedSchema>

export const AskExchangeIdSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .annotate({ identifier: 'AskExchangeId' })

export type AskExchangeId = Schema.Schema.Type<typeof AskExchangeIdSchema>

export const AskPriceSchema = Schema.Number.annotate({ description: 'The ask price.' }).annotate({
  identifier: 'AskPrice',
})

export type AskPrice = Schema.Schema.Type<typeof AskPriceSchema>

export const AskSizeSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The ask size. This represents the number of shares sellers are offering at the given ask price.',
  })
  .annotate({ identifier: 'AskSize' })

export type AskSize = Schema.Schema.Type<typeof AskSizeSchema>

export const BidExchangeIdSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .annotate({ identifier: 'BidExchangeId' })

export type BidExchangeId = Schema.Schema.Type<typeof BidExchangeIdSchema>

export const BidPriceSchema = Schema.Number.annotate({ description: 'The bid price.' }).annotate({
  identifier: 'BidPrice',
})

export type BidPrice = Schema.Schema.Type<typeof BidPriceSchema>

export const BidSizeSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
  })
  .annotate({ identifier: 'BidSize' })

export type BidSize = Schema.Schema.Type<typeof BidSizeSchema>

export const CloseSchema = Schema.Number.annotate({
  description: 'The close price for the symbol in the given time period.',
}).annotate({ identifier: 'Close' })

export type Close = Schema.Schema.Type<typeof CloseSchema>

export const CloseIndicesSchema = Schema.Number.annotate({
  description: 'The close value for the symbol in the given time period.',
}).annotate({ identifier: 'CloseIndices' })

export type CloseIndices = Schema.Schema.Type<typeof CloseIndicesSchema>

export const CompanySchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the security is actively listed.  If false, this means the company is no longer listed and cannot be traded.',
    }),
  ),
  bloomberg: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Bloomberg guid for the symbol.' }),
  ),
  ceo: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the company's current CEO." }),
  ),
  cik: Schema.optionalKey(
    Schema.String.annotate({ description: 'The official CIK guid used for SEC database/filings.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country in which the company is registered.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the company and what they do/offer.' }),
  ),
  employees: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The approximate number of employees for the company.',
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({ description: "The symbol's primary exchange." }),
  ),
  exchangeSymbol: Schema.optionalKey(
    Schema.String.annotate({
      description: "The exchange code (id) of the symbol's primary exchange.",
    }),
  ),
  figi: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The OpenFigi project guid for the symbol. (<a rel="nofollow" target="_blank" href="https://openfigi.com/">https://openfigi.com/</a>)',
    }),
  ),
  hq_address: Schema.optionalKey(
    Schema.String.annotate({ description: "The street address for the company's headquarters." }),
  ),
  hq_country: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country in which the company's headquarters is located.",
    }),
  ),
  hq_state: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state in which the company's headquarters is located.",
    }),
  ),
  industry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The industry in which the company operates.' }),
  ),
  lei: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Legal Entity Identifier (LEI) guid for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Legal_Entity_Identifier">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
    }),
  ),
  listdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date that the symbol was listed on the exchange.' }),
  ),
  logo: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of the entity's logo." }),
  ),
  marketcap: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current market cap for the company.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the company/entity.' }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number for the company. This is usually a corporate contact number.',
    }),
  ),
  sector: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sector of the indsutry in which the symbol operates.',
    }),
  ),
  sic: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Standard Industrial Classification (SIC) id for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Standard_Industrial_Classification">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
    }),
  ),
  similar: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'The exchange symbol that this item is traded under.',
      }),
    ).annotate({ description: 'A list of ticker symbols for similar companies.' }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'The exchange symbol that this item is traded under.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'A list of words related to the company.' }),
    ),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type or class of the security.  (<a alt="Full List of Ticker Types" href="https://massive.com/docs/rest/stocks/tickers/ticker-types">Full List of Ticker Types</a>)',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The last time this company record was updated.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of the company's website" }),
  ),
}).annotate({ identifier: 'Company' })

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const ConditionTypeMapSchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
    }),
  ),
}).annotate({ identifier: 'ConditionTypeMap' })

export type ConditionTypeMap = Schema.Schema.Type<typeof ConditionTypeMapSchema>

export const ConditionsSchema = Schema.Array(
  Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
)
  .annotate({
    description:
      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
  })
  .annotate({ identifier: 'Conditions' })

export type Conditions = Schema.Schema.Type<typeof ConditionsSchema>

export const ConditionsCryptoSchema = Schema.Array(
  Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
)
  .annotate({
    description:
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  })
  .annotate({ identifier: 'ConditionsCrypto' })

export type ConditionsCrypto = Schema.Schema.Type<typeof ConditionsCryptoSchema>

export const CountSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'The total number of results for this request.' })
  .annotate({ identifier: 'Count' })

export type Count = Schema.Schema.Type<typeof CountSchema>

export const CryptoExchangeSchema = Schema.Array(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    market: Schema.String.annotate({
      description: 'Market data type this exchange contains ( crypto only currently )',
    }),
    name: Schema.String.annotate({ description: 'Name of the exchange' }),
    type: Schema.String.annotate({ description: 'Type of exchange feed' }),
    url: Schema.String.annotate({ description: 'URL of this exchange' }),
  }),
).annotate({ identifier: 'CryptoExchange' })

export type CryptoExchange = Schema.Schema.Type<typeof CryptoExchangeSchema>

export const CryptoGroupedResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        T: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the end of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'CryptoGroupedResults' })

export type CryptoGroupedResults = Schema.Schema.Type<typeof CryptoGroupedResultsSchema>

export const CryptoHistoricTradesSchema = Schema.Struct({
  day: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date that was evaluated from the request.' }),
  map: Schema.Struct({}).annotate({ description: 'A map for shortened result keys.' }),
  msLatency: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The milliseconds of latency for the query results.',
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol pair that was evaluated from the request.',
  }),
  ticks: Schema.Array(
    Schema.Struct({
      c: Schema.Array(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
      ).annotate({
        description:
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      }),
      i: Schema.String.annotate({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
      p: Schema.Number.annotate({
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      s: Schema.Number.annotate({ description: 'The size of a trade (also known as volume).\n' }),
      t: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
    }),
  ),
}).annotate({ identifier: 'CryptoHistoricTrades' })

export type CryptoHistoricTrades = Schema.Schema.Type<typeof CryptoHistoricTradesSchema>

export const CryptoLastTradeSchema = Schema.Struct({
  last: Schema.optionalKey(
    Schema.Struct({
      conditions: Schema.Array(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
      ).annotate({
        description:
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      }),
      exchange: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
      price: Schema.Number.annotate({
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      size: Schema.Number.annotate({
        description: 'The size of a trade (also known as volume).\n',
      }),
      timestamp: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    }),
  ),
  symbol: Schema.String.annotate({
    description: 'The symbol pair that was evaluated from the request.',
  }),
}).annotate({ identifier: 'CryptoLastTrade' })

export type CryptoLastTrade = Schema.Schema.Type<typeof CryptoLastTradeSchema>

export const CryptoOpenCloseSchema = Schema.Struct({
  close: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  closingTrades: Schema.Array(
    Schema.Struct({
      c: Schema.Array(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
      ).annotate({
        description:
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      }),
      i: Schema.String.annotate({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
      p: Schema.Number.annotate({
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      s: Schema.Number.annotate({ description: 'The size of a trade (also known as volume).\n' }),
      t: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
    }),
  ).annotate({ description: 'An array of results containing the requested data.' }),
  day: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date requested.' }),
  isUTC: Schema.Boolean.annotate({
    description: 'Whether or not the timestamps are in UTC timezone.',
  }),
  open: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  openTrades: Schema.Array(
    Schema.Struct({
      c: Schema.Array(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
      ).annotate({
        description:
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      }),
      i: Schema.String.annotate({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
      p: Schema.Number.annotate({
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      s: Schema.Number.annotate({ description: 'The size of a trade (also known as volume).\n' }),
      t: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
    }),
  ).annotate({ description: 'An array of results containing the requested data.' }),
  symbol: Schema.String.annotate({
    description: 'The symbol pair that was evaluated from the request.',
  }),
}).annotate({ identifier: 'CryptoOpenClose' })

export type CryptoOpenClose = Schema.Schema.Type<typeof CryptoOpenCloseSchema>

export const CryptoSnapshotMinuteSchema = Schema.Struct({
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  n: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of transactions in the aggregate window.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  t: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
}).annotate({ identifier: 'CryptoSnapshotMinute' })

export type CryptoSnapshotMinute = Schema.Schema.Type<typeof CryptoSnapshotMinuteSchema>

export const CryptoSnapshotTickerSchema = Schema.Struct({
  ticker: Schema.optionalKey(
    Schema.Struct({
      day: Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
      }).annotate({ description: 'The most recent daily bar for this ticker.' }),
      fmv: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
        }),
      ),
      lastTrade: Schema.Struct({
        c: Schema.Array(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
        ).annotate({
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        }),
        i: Schema.String.annotate({
          description:
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        }),
        p: Schema.Number.annotate({
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        }),
        s: Schema.Number.annotate({ description: 'The size (volume) of the trade.' }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
        }),
        x: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        }),
      }).annotate({ description: 'The most recent trade for this ticker.' }),
      min: Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of transactions in the aggregate window.',
        }),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
      }).annotate({ description: 'The most recent minute bar for this ticker.' }),
      prevDay: Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
      }).annotate({ description: "The previous day's bar for this ticker." }),
      ticker: Schema.String.annotate({
        description: 'The exchange symbol that this item is traded under.',
      }),
      todaysChange: Schema.Number.annotate({
        description: 'The value of the change from the previous day.',
      }),
      todaysChangePerc: Schema.Number.annotate({
        description: 'The percentage change since the previous day.',
      }),
      updated: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The last updated timestamp.',
      }),
    }).annotate({ description: 'Contains the requested snapshot data for the specified ticker.' }),
  ),
}).annotate({ identifier: 'CryptoSnapshotTicker' })

export type CryptoSnapshotTicker = Schema.Schema.Type<typeof CryptoSnapshotTickerSchema>

export const CryptoSnapshotTickerFullBookSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      askCount: Schema.Number.annotate({
        description: 'The combined total number of asks in the book.',
      }),
      asks: Schema.Array(
        Schema.Struct({
          p: Schema.Number.annotate({ description: 'The price of this book level.' }),
          x: Schema.Struct({}).annotate({
            description:
              'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
          }),
        }),
      ),
      bidCount: Schema.Number.annotate({
        description: 'The combined total number of bids in the book.',
      }),
      bids: Schema.Array(
        Schema.Struct({
          p: Schema.Number.annotate({ description: 'The price of this book level.' }),
          x: Schema.Struct({}).annotate({
            description:
              'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
          }),
        }),
      ),
      spread: Schema.Number.annotate({
        description: 'The difference between the best bid and the best ask price across exchanges.',
      }),
      ticker: Schema.String.annotate({
        description: 'The exchange symbol that this item is traded under.',
      }),
      updated: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The last updated timestamp.',
      }),
    }),
  ),
}).annotate({ identifier: 'CryptoSnapshotTickerFullBook' })

export type CryptoSnapshotTickerFullBook = Schema.Schema.Type<
  typeof CryptoSnapshotTickerFullBookSchema
>

export const CryptoSnapshotTickersSchema = Schema.Struct({
  tickers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        day: Schema.Struct({
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        }).annotate({ description: 'The most recent daily bar for this ticker.' }),
        fmv: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastTrade: Schema.Struct({
          c: Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
          ).annotate({
            description:
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          }),
          i: Schema.String.annotate({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          }),
          p: Schema.Number.annotate({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          }),
          s: Schema.Number.annotate({ description: 'The size (volume) of the trade.' }),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
          }),
          x: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
          }),
        }).annotate({ description: 'The most recent trade for this ticker.' }),
        min: Schema.Struct({
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        }).annotate({ description: 'The most recent minute bar for this ticker.' }),
        prevDay: Schema.Struct({
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        }).annotate({ description: "The previous day's bar for this ticker." }),
        ticker: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        todaysChange: Schema.Number.annotate({
          description: 'The value of the change from the previous day.',
        }),
        todaysChangePerc: Schema.Number.annotate({
          description: 'The percentage change since the previous day.',
        }),
        updated: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The last updated timestamp.',
        }),
      }),
    ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
  ),
}).annotate({ identifier: 'CryptoSnapshotTickers' })

export type CryptoSnapshotTickers = Schema.Schema.Type<typeof CryptoSnapshotTickersSchema>

export const CryptoTickSchema = Schema.Struct({
  c: Schema.Array(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
  ).annotate({
    description:
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  }),
  i: Schema.String.annotate({
    description:
      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
  }),
  p: Schema.Number.annotate({
    description:
      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
  }),
  s: Schema.Number.annotate({ description: 'The size of a trade (also known as volume).\n' }),
  t: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  x: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  }),
}).annotate({ identifier: 'CryptoTick' })

export type CryptoTick = Schema.Schema.Type<typeof CryptoTickSchema>

export const CryptoTradeExchangeSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  })
  .annotate({ identifier: 'CryptoTradeExchange' })

export type CryptoTradeExchange = Schema.Schema.Type<typeof CryptoTradeExchangeSchema>

export const DateSchema = Schema.Union([
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
]).annotate({ identifier: 'Date' })

export type Date = Schema.Schema.Type<typeof DateSchema>

export const ExchangeSchema = Schema.Array(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique identifier for the exchange internal to Massive.  This is not an industry code or ISO standard.',
      }),
    ),
    id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the exchange.' })),
    market: Schema.optionalKey(
      Schema.String.annotate({ description: 'The market data type that this exchange contains.' }),
    ),
    mic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Market Identification Code or MIC as defined in ISO 10383 (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Market_Identifier_Code">https://en.wikipedia.org/wiki/Market_Identifier_Code</a>).',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the exchange.' })),
    tape: Schema.optionalKey(
      Schema.String.annotate({ description: 'The tape id of the exchange.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of exchange.\n- TRF = Trade Reporting Facility\n- exchange = Reporting exchange on the tape\n',
      }),
    ),
  }),
).annotate({ identifier: 'Exchange' })

export type Exchange = Schema.Schema.Type<typeof ExchangeSchema>

export const ExchangeIdSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .annotate({ identifier: 'ExchangeId' })

export type ExchangeId = Schema.Schema.Type<typeof ExchangeIdSchema>

export const FinancialSchema = Schema.Struct({
  cashChange: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7202000000] }),
  ),
  cashFlow: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [28293000000] }),
  ),
  costOfRevenue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [54381000000] }),
  ),
  currentAssets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [143810000000] }),
  ),
  currentCash: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27491000000] }),
  ),
  currentDebt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [18478000000] }),
  ),
  grossProfit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [33912000000] }),
  ),
  netIncome: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20065000000] }),
  ),
  operatingExpense: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7638000000] }),
  ),
  operatingGainsLosses: Schema.optionalKey(Schema.Number),
  operatingIncome: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [26274000000] }),
  ),
  operatingRevenue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [88293000000] }),
  ),
  reportDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Report Date', jsonSchemaExamples: ['2017-12-31T00:00:00.000Z'] }),
  reportDateStr: Schema.String.annotate({
    description: 'Report date as non date format',
    jsonSchemaExamples: ['2017-12-31'],
  }),
  researchAndDevelopment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3407000000] }),
  ),
  shareholderEquity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [140199000000] }),
  ),
  symbol: Schema.String.annotate({ description: 'Stock Symbol', jsonSchemaExamples: ['AAPL'] }),
  totalAssets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [406794000000] }),
  ),
  totalCash: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [77153000000] }),
  ),
  totalDebt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [122400000000] }),
  ),
  totalLiabilities: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [266595000000] }),
  ),
  totalRevenue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [88293000000] }),
  ),
}).annotate({ identifier: 'Financial' })

export type Financial = Schema.Schema.Type<typeof FinancialSchema>

export const FinancialsSchema = Schema.StructWithRest(
  Schema.Struct({
    EBITDAMargin: Schema.optionalKey(Schema.Number),
    accumulatedOtherComprehensiveIncome: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    accumulatedRetainedEarningsDeficit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    assetTurnover: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    assets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    assetsAverage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    assetsCurrent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    assetsNonCurrent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    averageEquity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    bookValuePerShare: Schema.optionalKey(Schema.Number),
    calendarDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2019-03-31'] }),
    ),
    capitalExpenditure: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    cashAndEquivalents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    cashAndEquivalentsUSD: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    consolidatedIncome: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    costOfRevenue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    currentLiabilities: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    currentRatio: Schema.optionalKey(Schema.Number),
    debt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    debtCurrent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    debtNonCurrent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    debtToEquityRatio: Schema.optionalKey(Schema.Number),
    debtUSD: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    deferredRevenue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    deposits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    depreciationAmortizationAndAccretion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    dividendYield: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    dividendsPerBasicCommonShare: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    earningBeforeInterestTaxes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    earningBeforeInterestTaxesUSD: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    earningsBeforeInterestTaxesDepreciationAmortization: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()),
    ),
    earningsBeforeInterestTaxesDepreciationAmortizationUSD: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()),
    ),
    earningsBeforeTax: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    earningsPerBasicShare: Schema.optionalKey(Schema.Number),
    earningsPerBasicShareUSD: Schema.optionalKey(Schema.Number),
    earningsPerDilutedShare: Schema.optionalKey(Schema.Number),
    effectOfExchangeRateChangesOnCash: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    enterpriseValue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    enterpriseValueOverEBIT: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    enterpriseValueOverEBITDA: Schema.optionalKey(Schema.Number),
    foreignCurrencyUSDExchangeRate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    freeCashFlow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    freeCashFlowPerShare: Schema.optionalKey(Schema.Number),
    goodwillAndIntangibleAssets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    grossMargin: Schema.optionalKey(Schema.Number),
    grossProfit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    incomeTaxExpense: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    interestExpense: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    inventory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    investedCapital: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    investedCapitalAverage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    investments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    investmentsCurrent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    investmentsNonCurrent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    issuanceDebtSecurities: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    issuanceEquityShares: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    liabilitiesNonCurrent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    marketCapitalization: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netCashFlow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netCashFlowBusinessAcquisitionsDisposals: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()),
    ),
    netCashFlowFromFinancing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netCashFlowFromInvesting: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netCashFlowFromOperations: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netCashFlowInvestmentAcquisitionsDisposals: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()),
    ),
    netIncome: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netIncomeCommonStock: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netIncomeCommonStockUSD: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netIncomeToNonControllingInterests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    netLossIncomeFromDiscontinuedOperations: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()),
    ),
    operatingExpenses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    operatingIncome: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    paymentDividendsOtherCashDistributions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    payoutRatio: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    period: Schema.optionalKey(
      Schema.Literals(['Q', 'T', 'QA', 'TA', 'Y', 'YA']).annotate({
        description: 'Reporting period.',
        jsonSchemaExamples: ['Q'],
      }),
    ),
    preferredDividendsIncomeStatementImpact: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()),
    ),
    priceEarnings: Schema.optionalKey(Schema.Number),
    priceSales: Schema.optionalKey(Schema.Number),
    priceToBookValue: Schema.optionalKey(Schema.Number),
    priceToEarningsRatio: Schema.optionalKey(Schema.Number),
    priceToSalesRatio: Schema.optionalKey(Schema.Number),
    profitMargin: Schema.optionalKey(Schema.Number),
    propertyPlantEquipmentNet: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reportPeriod: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2019-03-31'] }),
    ),
    researchAndDevelopmentExpense: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    returnOnAverageAssets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    returnOnAverageEquity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    returnOnInvestedCapital: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    returnOnSales: Schema.optionalKey(Schema.Number),
    revenues: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    revenuesUSD: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    salesPerShare: Schema.optionalKey(Schema.Number),
    sellingGeneralAndAdministrativeExpense: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    shareBasedCompensation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    shareFactor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sharePriceAdjustedClose: Schema.optionalKey(Schema.Number),
    shareholdersEquity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    shareholdersEquityUSD: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    shares: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tangibleAssetValue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tangibleAssetsBookValuePerShare: Schema.optionalKey(Schema.Number),
    taxAssets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    taxLiabilities: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    ticker: Schema.String.annotate({
      description: 'The exchange symbol that this item is traded under.',
    }),
    totalLiabilities: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tradeAndNonTradePayables: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tradeAndNonTradeReceivables: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['1999-03-28'] }),
    ),
    weightedAverageShares: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    weightedAverageSharesDiluted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    workingCapital: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      ['exDate', 'paymentDate', 'ratio', 'tofactor', 'forfactor'].every((key) => key in input),
    ),
  )
  .annotate({ description: 'Financials' })
  .annotate({ identifier: 'Financials' })

export type Financials = Schema.Schema.Type<typeof FinancialsSchema>

export const FmvSchema = Schema.Number.annotate({
  description:
    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
}).annotate({ identifier: 'Fmv' })

export type Fmv = Schema.Schema.Type<typeof FmvSchema>

export const ForexConversionSchema = Schema.Struct({
  converted: Schema.Number.annotate({ description: 'The result of the conversion.' }),
  from: Schema.String.annotate({ description: 'The "from" currency symbol.' }),
  initialAmount: Schema.Number.annotate({ description: 'The amount to convert.' }),
  last: Schema.optionalKey(
    Schema.Struct({
      ask: Schema.Number.annotate({ description: 'The ask price.' }),
      bid: Schema.Number.annotate({ description: 'The bid price.' }),
      exchange: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
      timestamp: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    }),
  ),
  to: Schema.String.annotate({ description: 'The "to" currency symbol.' }),
}).annotate({ identifier: 'ForexConversion' })

export type ForexConversion = Schema.Schema.Type<typeof ForexConversionSchema>

export const ForexExchangeIdSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .annotate({ identifier: 'ForexExchangeId' })

export type ForexExchangeId = Schema.Schema.Type<typeof ForexExchangeIdSchema>

export const ForexGroupedResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        T: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the end of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'ForexGroupedResults' })

export type ForexGroupedResults = Schema.Schema.Type<typeof ForexGroupedResultsSchema>

export const ForexHistoricTradesSchema = Schema.Struct({
  day: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date that was evaluated from the request.' }),
  map: Schema.Struct({}).annotate({ description: 'A map for shortened result keys.' }),
  msLatency: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The milliseconds of latency for the query results.',
  }),
  pair: Schema.String.annotate({
    description: 'The currency pair that was evaluated from the request.',
  }),
  ticks: Schema.Array(
    Schema.Struct({
      a: Schema.Number.annotate({ description: 'The ask price.' }),
      b: Schema.Number.annotate({ description: 'The bid price.' }),
      t: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
    }),
  ),
}).annotate({ identifier: 'ForexHistoricTrades' })

export type ForexHistoricTrades = Schema.Schema.Type<typeof ForexHistoricTradesSchema>

export const ForexPairLastQuoteSchema = Schema.Struct({
  last: Schema.optionalKey(
    Schema.Struct({
      ask: Schema.Number.annotate({ description: 'The ask price.' }),
      bid: Schema.Number.annotate({ description: 'The bid price.' }),
      exchange: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
      timestamp: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    }),
  ),
  symbol: Schema.String.annotate({
    description: 'The symbol pair that was evaluated from the request.',
  }),
}).annotate({ identifier: 'ForexPairLastQuote' })

export type ForexPairLastQuote = Schema.Schema.Type<typeof ForexPairLastQuoteSchema>

export const ForexPreviousCloseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        T: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'ForexPreviousClose' })

export type ForexPreviousClose = Schema.Schema.Type<typeof ForexPreviousCloseSchema>

export const ForexSnapshotLastQuoteSchema = Schema.Struct({
  a: Schema.Number.annotate({ description: 'The ask price.' }),
  b: Schema.Number.annotate({ description: 'The bid price.' }),
  t: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The millisecond accuracy timestamp of the quote.',
  }),
  x: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The exchange ID on which this quote happened.',
  }),
}).annotate({ identifier: 'ForexSnapshotLastQuote' })

export type ForexSnapshotLastQuote = Schema.Schema.Type<typeof ForexSnapshotLastQuoteSchema>

export const ForexSnapshotPrevDaySchema = Schema.Struct({
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
}).annotate({ identifier: 'ForexSnapshotPrevDay' })

export type ForexSnapshotPrevDay = Schema.Schema.Type<typeof ForexSnapshotPrevDaySchema>

export const ForexSnapshotTickerSchema = Schema.Struct({
  ticker: Schema.optionalKey(
    Schema.Struct({
      day: Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
      }).annotate({
        description:
          'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
      }),
      fmv: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
        }),
      ),
      lastQuote: Schema.Struct({
        a: Schema.Number.annotate({ description: 'The ask price.' }),
        b: Schema.Number.annotate({ description: 'The bid price.' }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The millisecond accuracy timestamp of the quote.',
        }),
        x: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The exchange ID on which this quote happened.',
        }),
      }).annotate({ description: 'The most recent quote for this ticker.' }),
      min: Schema.Struct({
        c: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
        ),
        h: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
        ),
        l: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
        ),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
        ),
        t: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        ),
        v: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
        ),
      }).annotate({ description: 'The most recent minute bar for this ticker.' }),
      prevDay: Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
      }).annotate({
        description:
          "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
      }),
      ticker: Schema.String.annotate({
        description: 'The exchange symbol that this item is traded under.',
      }),
      todaysChange: Schema.Number.annotate({
        description: 'The value of the change from the previous day.',
      }),
      todaysChangePerc: Schema.Number.annotate({
        description: 'The percentage change since the previous day.',
      }),
      updated: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The last updated timestamp.',
      }),
    }).annotate({ description: 'Contains the requested snapshot data for the specified ticker.' }),
  ),
}).annotate({ identifier: 'ForexSnapshotTicker' })

export type ForexSnapshotTicker = Schema.Schema.Type<typeof ForexSnapshotTickerSchema>

export const ForexSnapshotTickersSchema = Schema.Struct({
  tickers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        day: Schema.Struct({
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
        }).annotate({
          description:
            'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
        }),
        fmv: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastQuote: Schema.Struct({
          a: Schema.Number.annotate({ description: 'The ask price.' }),
          b: Schema.Number.annotate({ description: 'The bid price.' }),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The millisecond accuracy timestamp of the quote.',
          }),
          x: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The exchange ID on which this quote happened.',
          }),
        }).annotate({ description: 'The most recent quote for this ticker.' }),
        min: Schema.Struct({
          c: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The close price for the symbol in the given time period.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The highest price for the symbol in the given time period.',
            }),
          ),
          l: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The lowest price for the symbol in the given time period.',
            }),
          ),
          n: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of transactions in the aggregate window.',
            }),
          ),
          o: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The open price for the symbol in the given time period.',
            }),
          ),
          t: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
          ),
          v: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The trading volume of the symbol in the given time period.',
            }),
          ),
        }).annotate({ description: 'The most recent minute bar for this ticker.' }),
        prevDay: Schema.Struct({
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        }).annotate({
          description:
            "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
        }),
        ticker: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        todaysChange: Schema.Number.annotate({
          description: 'The value of the change from the previous day.',
        }),
        todaysChangePerc: Schema.Number.annotate({
          description: 'The percentage change since the previous day.',
        }),
        updated: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The last updated timestamp.',
        }),
      }),
    ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
  ),
}).annotate({ identifier: 'ForexSnapshotTickers' })

export type ForexSnapshotTickers = Schema.Schema.Type<typeof ForexSnapshotTickersSchema>

export const ForexTickerResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'ForexTickerResults' })

export type ForexTickerResults = Schema.Schema.Type<typeof ForexTickerResultsSchema>

export const HighSchema = Schema.Number.annotate({
  description: 'The highest price for the symbol in the given time period.',
}).annotate({ identifier: 'High' })

export type High = Schema.Schema.Type<typeof HighSchema>

export const HighIndicesSchema = Schema.Number.annotate({
  description: 'The highest value for the symbol in the given time period.',
}).annotate({ identifier: 'HighIndices' })

export type HighIndices = Schema.Schema.Type<typeof HighIndicesSchema>

export const IndexAggsBaseSchema = Schema.Struct({
  queryCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of aggregates (minute or day) used to generate the response.',
  }),
  request_id: Schema.String.annotate({ description: 'A request id assigned by the server.' }),
  resultsCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results for this request.',
  }),
  status: Schema.String.annotate({ description: "The status of this request's response." }),
}).annotate({ identifier: 'IndexAggsBase' })

export type IndexAggsBase = Schema.Schema.Type<typeof IndexAggsBaseSchema>

export const IndicatorsSchema = Schema.Array(
  Schema.Number.check(Schema.isInt()).annotate({ description: 'The indicator code.\n' }),
)
  .annotate({
    description:
      'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
  })
  .annotate({ identifier: 'Indicators' })

export type Indicators = Schema.Schema.Type<typeof IndicatorsSchema>

export const IndicesGroupedResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close value for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest value for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest value for the symbol in the given time period.',
        }),
        o: Schema.Number.annotate({
          description: 'The open value for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'IndicesGroupedResults' })

export type IndicesGroupedResults = Schema.Schema.Type<typeof IndicesGroupedResultsSchema>

export const IndicesOpenCloseSchema = Schema.Struct({
  afterHours: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The close value of the ticker symbol in after hours trading.',
    }),
  ),
  close: Schema.Number.annotate({
    description: 'The close value for the symbol in the given time period.',
  }),
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The requested date.' }),
  high: Schema.Number.annotate({
    description: 'The highest value for the symbol in the given time period.',
  }),
  low: Schema.Number.annotate({
    description: 'The lowest value for the symbol in the given time period.',
  }),
  open: Schema.Number.annotate({
    description: 'The open value for the symbol in the given time period.',
  }),
  preMarket: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The open value of the ticker symbol in pre-market trading.',
    }),
  ),
  status: Schema.String.annotate({ description: "The status of this request's response." }),
  symbol: Schema.String.annotate({
    description: 'The exchange symbol that this item is traded under.',
  }),
}).annotate({ identifier: 'IndicesOpenClose' })

export type IndicesOpenClose = Schema.Schema.Type<typeof IndicesOpenCloseSchema>

export const IndicesPreviousCloseResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        T: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        c: Schema.Number.annotate({
          description: 'The close value for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest value for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest value for the symbol in the given time period.',
        }),
        o: Schema.Number.annotate({
          description: 'The open value for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'IndicesPreviousCloseResults' })

export type IndicesPreviousCloseResults = Schema.Schema.Type<
  typeof IndicesPreviousCloseResultsSchema
>

export const IndicesTickerResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close value for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest value for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest value for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open value for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'IndicesTickerResults' })

export type IndicesTickerResults = Schema.Schema.Type<typeof IndicesTickerResultsSchema>

export const LocalesSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        locale: Schema.optionalKey(
          Schema.String.annotate({ description: 'An abbreviated country name.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the country.' }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'Locales' })

export type Locales = Schema.Schema.Type<typeof LocalesSchema>

export const LowSchema = Schema.Number.annotate({
  description: 'The lowest price for the symbol in the given time period.',
}).annotate({ identifier: 'Low' })

export type Low = Schema.Schema.Type<typeof LowSchema>

export const LowIndicesSchema = Schema.Number.annotate({
  description: 'The lowest value for the symbol in the given time period.',
}).annotate({ identifier: 'LowIndices' })

export type LowIndices = Schema.Schema.Type<typeof LowIndicesSchema>

export const MapSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The descriptive name of this results key' }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['string', 'int', 'int64', 'float64']).annotate({
          description: 'The data type of this results key',
        }),
      ),
    }).annotate({ description: 'A dynamic key from the results set' }),
  ),
})
  .annotate({
    description:
      'A mapping of the keys returned in the results to their descriptive name and data types.',
  })
  .annotate({ identifier: 'Map' })

export type Map = Schema.Schema.Type<typeof MapSchema>

export const MarketHolidaySchema = Schema.Array(
  Schema.Struct({
    close: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: "The market close time on the holiday (if it's not closed)." }),
    ),
    date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the holiday.' }),
    exchange: Schema.String.annotate({ description: 'Which market the record is for.' }),
    name: Schema.String.annotate({ description: 'The name of the holiday.' }),
    open: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: "The market open time on the holiday (if it's not closed)." }),
    ),
    status: Schema.String.annotate({ description: 'The status of the market on the holiday.' }),
  }),
)
  .annotate({ description: 'An array of upcoming market holidays and their corresponding dates.' })
  .annotate({ identifier: 'MarketHoliday' })

export type MarketHoliday = Schema.Schema.Type<typeof MarketHolidaySchema>

export const MarketStatusSchema = Schema.Struct({
  afterHours: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the market is in post-market hours.' }),
  ),
  currencies: Schema.optionalKey(
    Schema.Struct({
      crypto: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status of the crypto market.' }),
      ),
      fx: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status of the forex market.' }),
      ),
    }),
  ),
  earlyHours: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the market is in pre-market hours.' }),
  ),
  exchanges: Schema.optionalKey(
    Schema.Struct({
      nasdaq: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status of the Nasdaq market.' }),
      ),
      nyse: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status of the NYSE market.' }),
      ),
      otc: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status of the OTC market.' }),
      ),
    }),
  ),
  market: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of the market as a whole.' }),
  ),
  serverTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The current time of the server.' }),
  ),
}).annotate({ identifier: 'MarketStatus' })

export type MarketStatus = Schema.Schema.Type<typeof MarketStatusSchema>

export const MarketsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        desc: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description of the market.' }),
        ),
        market: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the market.' }),
        ),
      }),
    ).annotate({ description: 'A list of supported markets.' }),
  ),
}).annotate({ identifier: 'Markets' })

export type Markets = Schema.Schema.Type<typeof MarketsSchema>

export const MsLatencySchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'The milliseconds of latency for the query results.' })
  .annotate({ identifier: 'MsLatency' })

export type MsLatency = Schema.Schema.Type<typeof MsLatencySchema>

export const NewsSchema = Schema.Array(
  Schema.Struct({
    image: Schema.optionalKey(
      Schema.String.annotate({ description: 'A URL of the image for the news article, if found.' }),
    ),
    keywords: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'Common keywords of the news article.' }),
      ).annotate({ description: 'A list of common keywords related to the news article.' }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({ description: 'The publication source of the article.' }),
    ),
    summary: Schema.optionalKey(
      Schema.String.annotate({ description: 'A summary of the news article.' }),
    ),
    symbols: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
      ).annotate({ description: 'A list of ticker symbols relating to the article.' }),
    ),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp of the news article.' }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title of the news article.' }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A direct link to the news article from its source publication.',
      }),
    ),
  }),
).annotate({ identifier: 'News' })

export type News = Schema.Schema.Type<typeof NewsSchema>

export const NumberOfItemsSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'The number of transactions in the aggregate window.' })
  .annotate({ identifier: 'NumberOfItems' })

export type NumberOfItems = Schema.Schema.Type<typeof NumberOfItemsSchema>

export const OTCSchema = Schema.Boolean.annotate({
  description:
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
}).annotate({ identifier: 'OTC' })

export type OTC = Schema.Schema.Type<typeof OTCSchema>

export const OpenSchema = Schema.Number.annotate({
  description: 'The open price for the symbol in the given time period.',
}).annotate({ identifier: 'Open' })

export type Open = Schema.Schema.Type<typeof OpenSchema>

export const OpenIndicesSchema = Schema.Number.annotate({
  description: 'The open value for the symbol in the given time period.',
}).annotate({ identifier: 'OpenIndices' })

export type OpenIndices = Schema.Schema.Type<typeof OpenIndicesSchema>

export const PaginationHooksBaseSchema = Schema.Struct({
  next_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If present, this value can be used to fetch the next page of data.',
    }),
  ),
}).annotate({ identifier: 'PaginationHooksBase' })

export type PaginationHooksBase = Schema.Schema.Type<typeof PaginationHooksBaseSchema>

export const PreviousCloseResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        T: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'PreviousCloseResults' })

export type PreviousCloseResults = Schema.Schema.Type<typeof PreviousCloseResultsSchema>

export const PriceSchema = Schema.Number.annotate({
  description:
    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
}).annotate({ identifier: 'Price' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const QueryCountSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'The number of aggregates (minute or day) used to generate the response.',
  })
  .annotate({ identifier: 'QueryCount' })

export type QueryCount = Schema.Schema.Type<typeof QueryCountSchema>

export const RatingSectionSchema = Schema.Struct({
  current: Schema.Number.annotate({
    description: 'Analyst Rating at current month',
    jsonSchemaExamples: [0],
  }),
  month1: Schema.Number.annotate({
    description: 'Analyst Ratings at 1 month in the future',
    jsonSchemaExamples: [1],
  }),
  month2: Schema.Number.annotate({
    description: 'Analyst Ratings at 2 month in the future',
    jsonSchemaExamples: [3],
  }),
  month3: Schema.Number.annotate({
    description: 'Analyst Ratings at 3 month in the future',
    jsonSchemaExamples: [4],
  }),
  month4: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Analyst Ratings at 4 month in the future',
      jsonSchemaExamples: [3],
    }),
  ),
  month5: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Analyst Ratings at 5 month in the future',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ identifier: 'RatingSection' })

export type RatingSection = Schema.Schema.Type<typeof RatingSectionSchema>

export const RequestIDSchema = Schema.String.annotate({
  description: 'A request id assigned by the server.',
}).annotate({ identifier: 'RequestID' })

export type RequestID = Schema.Schema.Type<typeof RequestIDSchema>

export const RequestIdBaseSchema = Schema.Struct({
  request_id: Schema.String.annotate({ description: 'A request id assigned by the server.' }),
}).annotate({ identifier: 'RequestIdBase' })

export type RequestIdBase = Schema.Schema.Type<typeof RequestIdBaseSchema>

export const SequenceNumberSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
  })
  .annotate({ identifier: 'SequenceNumber' })

export type SequenceNumber = Schema.Schema.Type<typeof SequenceNumberSchema>

export const SizeSchema = Schema.Number.annotate({
  description: 'The size of a trade (also known as volume).\n',
}).annotate({ identifier: 'Size' })

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const SnapshotMinOHLCVSchema = Schema.Struct({
  c: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The close price for the symbol in the given time period.',
    }),
  ),
  h: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The highest price for the symbol in the given time period.',
    }),
  ),
  l: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The lowest price for the symbol in the given time period.',
    }),
  ),
  n: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of transactions in the aggregate window.',
    }),
  ),
  o: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The open price for the symbol in the given time period.',
    }),
  ),
  t: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix millisecond timestamp for the start of the aggregate window.',
    }),
  ),
  v: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The trading volume of the symbol in the given time period.',
    }),
  ),
}).annotate({ identifier: 'SnapshotMinOHLCV' })

export type SnapshotMinOHLCV = Schema.Schema.Type<typeof SnapshotMinOHLCVSchema>

export const SnapshotOHLCVSchema = Schema.Struct({
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
}).annotate({ identifier: 'SnapshotOHLCV' })

export type SnapshotOHLCV = Schema.Schema.Type<typeof SnapshotOHLCVSchema>

export const SnapshotOHLCVVWSchema = Schema.Struct({
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
}).annotate({ identifier: 'SnapshotOHLCVVW' })

export type SnapshotOHLCVVW = Schema.Schema.Type<typeof SnapshotOHLCVVWSchema>

export const SnapshotOHLCVVWOtcSchema = Schema.Struct({
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  dv: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The volume including fractional shares, respresented as a string.',
    }),
  ),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
}).annotate({ identifier: 'SnapshotOHLCVVWOtc' })

export type SnapshotOHLCVVWOtc = Schema.Schema.Type<typeof SnapshotOHLCVVWOtcSchema>

export const StandardBaseSchema = Schema.Struct({
  ...Schema.Struct({
    request_id: Schema.String.annotate({ description: 'A request id assigned by the server.' }),
  }).fields,
  ...Schema.Struct({
    count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of results for this request.',
      }),
    ),
    status: Schema.String.annotate({ description: "The status of this request's response." }),
  }).fields,
}).annotate({ identifier: 'StandardBase' })

export type StandardBase = Schema.Schema.Type<typeof StandardBaseSchema>

export const StatusSchema = Schema.String.annotate({
  description: "The status of this request's response.",
}).annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const StatusBaseSchema = Schema.Struct({
  status: Schema.String.annotate({ description: "The status of this request's response." }),
}).annotate({ identifier: 'StatusBase' })

export type StatusBase = Schema.Schema.Type<typeof StatusBaseSchema>

export const StatusCountBaseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of results for this request.',
    }),
  ),
  status: Schema.String.annotate({ description: "The status of this request's response." }),
}).annotate({ identifier: 'StatusCountBase' })

export type StatusCountBase = Schema.Schema.Type<typeof StatusCountBaseSchema>

export const StockSymbolSchema = Schema.String.annotate({
  description: 'The exchange symbol that this item is traded under.',
}).annotate({ identifier: 'StockSymbol' })

export type StockSymbol = Schema.Schema.Type<typeof StockSymbolSchema>

export const StocksGroupedResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        T: Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        otc: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          }),
        ),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the end of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'StocksGroupedResults' })

export type StocksGroupedResults = Schema.Schema.Type<typeof StocksGroupedResultsSchema>

export const StocksOpenCloseSchema = Schema.Struct({
  afterHours: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The close price of the ticker symbol in after hours trading.',
    }),
  ),
  close: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The requested date.' }),
  high: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  low: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  open: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  preMarket: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The open price of the ticker symbol in pre-market trading.',
    }),
  ),
  status: Schema.String.annotate({ description: "The status of this request's response." }),
  symbol: Schema.String.annotate({
    description: 'The exchange symbol that this item is traded under.',
  }),
  volume: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
}).annotate({ identifier: 'StocksOpenClose' })

export type StocksOpenClose = Schema.Schema.Type<typeof StocksOpenCloseSchema>

export const StocksSnapshotLastQuoteSchema = Schema.Struct({
  P: Schema.Number.annotate({ description: 'The ask price.' }),
  S: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ask size in lots.' }),
  p: Schema.Number.annotate({ description: 'The bid price.' }),
  s: Schema.Number.check(Schema.isInt()).annotate({ description: 'The bid size in lots.' }),
  t: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  }),
}).annotate({ identifier: 'StocksSnapshotLastQuote' })

export type StocksSnapshotLastQuote = Schema.Schema.Type<typeof StocksSnapshotLastQuoteSchema>

export const StocksSnapshotMinuteSchema = Schema.Struct({
  av: Schema.Number.check(Schema.isInt()).annotate({ description: 'The accumulated volume.' }),
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  dav: Schema.String.annotate({
    description: 'The accumulated volume including fractional shares, respresented as a string.',
  }),
  dv: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The volume including fractional shares, respresented as a string.',
    }),
  ),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  n: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of transactions in the aggregate window.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  t: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
}).annotate({ identifier: 'StocksSnapshotMinute' })

export type StocksSnapshotMinute = Schema.Schema.Type<typeof StocksSnapshotMinuteSchema>

export const StocksSnapshotMinuteOTCSchema = Schema.Struct({
  av: Schema.Number.check(Schema.isInt()).annotate({ description: 'The accumulated volume.' }),
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  dav: Schema.String.annotate({
    description: 'The accumulated volume including fractional shares, respresented as a string.',
  }),
  dv: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The volume including fractional shares, respresented as a string.',
    }),
  ),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  n: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of transactions in the aggregate window.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  t: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
}).annotate({ identifier: 'StocksSnapshotMinuteOTC' })

export type StocksSnapshotMinuteOTC = Schema.Schema.Type<typeof StocksSnapshotMinuteOTCSchema>

export const StocksSnapshotPrevDaySchema = Schema.Struct({
  c: Schema.Number.annotate({
    description: 'The close price for the symbol in the given time period.',
  }),
  h: Schema.Number.annotate({
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: Schema.Number.annotate({
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: Schema.Number.annotate({
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  v: Schema.Number.annotate({
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
}).annotate({ identifier: 'StocksSnapshotPrevDay' })

export type StocksSnapshotPrevDay = Schema.Schema.Type<typeof StocksSnapshotPrevDaySchema>

export const StocksSnapshotTickerSchema = Schema.Struct({
  ticker: Schema.optionalKey(
    Schema.Struct({
      day: Schema.optionalKey(
        Schema.Struct({
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          dv: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The volume including fractional shares, respresented as a string.',
            }),
          ),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          otc: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            }),
          ),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        }).annotate({ description: 'The most recent daily bar for this ticker.' }),
      ),
      fmv: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
        }),
      ),
      lastQuote: Schema.optionalKey(
        Schema.Struct({
          P: Schema.Number.annotate({ description: 'The ask price.' }),
          S: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ask size in lots.' }),
          p: Schema.Number.annotate({ description: 'The bid price.' }),
          s: Schema.Number.check(Schema.isInt()).annotate({ description: 'The bid size in lots.' }),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
        }).annotate({
          description:
            'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
        }),
      ),
      lastTrade: Schema.optionalKey(
        Schema.Struct({
          c: Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
          ).annotate({
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          }),
          ds: Schema.String.annotate({
            description:
              'The size of the trade including fractional shares, respresented as a string.',
          }),
          i: Schema.String.annotate({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          }),
          p: Schema.Number.annotate({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          }),
          s: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The size (volume) of the trade.',
          }),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
          x: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        }).annotate({
          description:
            'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
        }),
      ),
      min: Schema.optionalKey(
        Schema.Struct({
          av: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The accumulated volume.',
          }),
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          dav: Schema.String.annotate({
            description:
              'The accumulated volume including fractional shares, respresented as a string.',
          }),
          dv: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The volume including fractional shares, respresented as a string.',
            }),
          ),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          otc: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            }),
          ),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        }).annotate({ description: 'The most recent minute bar for this ticker.' }),
      ),
      prevDay: Schema.optionalKey(
        Schema.Struct({
          c: Schema.Number.annotate({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Schema.Number.annotate({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Schema.Number.annotate({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          o: Schema.Number.annotate({
            description: 'The open price for the symbol in the given time period.',
          }),
          otc: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            }),
          ),
          v: Schema.Number.annotate({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        }).annotate({ description: "The previous day's bar for this ticker." }),
      ),
      ticker: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The exchange symbol that this item is traded under.',
        }),
      ),
      todaysChange: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The value of the change from the previous day.' }),
      ),
      todaysChangePerc: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The percentage change since the previous day.' }),
      ),
      updated: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The last updated timestamp.',
        }),
      ),
    }).annotate({ description: 'Contains the requested snapshot data for the specified ticker.' }),
  ),
}).annotate({ identifier: 'StocksSnapshotTicker' })

export type StocksSnapshotTicker = Schema.Schema.Type<typeof StocksSnapshotTickerSchema>

export const StocksSnapshotTickersSchema = Schema.Struct({
  tickers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Struct({
            c: Schema.Number.annotate({
              description: 'The close price for the symbol in the given time period.',
            }),
            dv: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The volume including fractional shares, respresented as a string.',
              }),
            ),
            h: Schema.Number.annotate({
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: Schema.Number.annotate({
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: Schema.Number.annotate({
              description: 'The open price for the symbol in the given time period.',
            }),
            otc: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              }),
            ),
            v: Schema.Number.annotate({
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
          }).annotate({ description: 'The most recent daily bar for this ticker.' }),
        ),
        fmv: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastQuote: Schema.optionalKey(
          Schema.Struct({
            P: Schema.Number.annotate({ description: 'The ask price.' }),
            S: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ask size in lots.',
            }),
            p: Schema.Number.annotate({ description: 'The bid price.' }),
            s: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The bid size in lots.',
            }),
            t: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
          }).annotate({
            description:
              'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
          }),
        ),
        lastTrade: Schema.optionalKey(
          Schema.Struct({
            c: Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
            ).annotate({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            }),
            ds: Schema.String.annotate({
              description:
                'The size of the trade including fractional shares, respresented as a string.',
            }),
            i: Schema.String.annotate({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
            p: Schema.Number.annotate({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
            s: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The size (volume) of the trade.',
            }),
            t: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
            x: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          }).annotate({
            description:
              'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
          }),
        ),
        min: Schema.optionalKey(
          Schema.Struct({
            av: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The accumulated volume.',
            }),
            c: Schema.Number.annotate({
              description: 'The close price for the symbol in the given time period.',
            }),
            dav: Schema.String.annotate({
              description:
                'The accumulated volume including fractional shares, respresented as a string.',
            }),
            dv: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The volume including fractional shares, respresented as a string.',
              }),
            ),
            h: Schema.Number.annotate({
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: Schema.Number.annotate({
              description: 'The lowest price for the symbol in the given time period.',
            }),
            n: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of transactions in the aggregate window.',
            }),
            o: Schema.Number.annotate({
              description: 'The open price for the symbol in the given time period.',
            }),
            otc: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              }),
            ),
            t: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
            v: Schema.Number.annotate({
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
          }).annotate({ description: 'The most recent minute bar for this ticker.' }),
        ),
        prevDay: Schema.optionalKey(
          Schema.Struct({
            c: Schema.Number.annotate({
              description: 'The close price for the symbol in the given time period.',
            }),
            h: Schema.Number.annotate({
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: Schema.Number.annotate({
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: Schema.Number.annotate({
              description: 'The open price for the symbol in the given time period.',
            }),
            otc: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              }),
            ),
            v: Schema.Number.annotate({
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: Schema.Number.annotate({ description: 'The volume weighted average price.' }),
          }).annotate({ description: "The previous day's bar for this ticker." }),
        ),
        ticker: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The exchange symbol that this item is traded under.',
          }),
        ),
        todaysChange: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The value of the change from the previous day.' }),
        ),
        todaysChangePerc: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The percentage change since the previous day.' }),
        ),
        updated: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The last updated timestamp.',
          }),
        ),
      }),
    ).annotate({ description: 'An array of snapshot data for the specified tickers.' }),
  ),
}).annotate({ identifier: 'StocksSnapshotTickers' })

export type StocksSnapshotTickers = Schema.Schema.Type<typeof StocksSnapshotTickersSchema>

export const StocksTickerResultsOTCSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        otc: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          }),
        ),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'StocksTickerResultsOTC' })

export type StocksTickerResultsOTC = Schema.Schema.Type<typeof StocksTickerResultsOTCSchema>

export const StocksV2BaseSchema = Schema.Struct({
  T: Schema.String.annotate({ description: 'The exchange symbol that this item is traded under.' }),
  f: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  }),
  q: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
    }),
  t: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  }),
  y: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  }),
}).annotate({ identifier: 'StocksV2Base' })

export type StocksV2Base = Schema.Schema.Type<typeof StocksV2BaseSchema>

export const StocksV2NBBOSchema = Schema.Struct({
  ...Schema.Struct({
    T: Schema.String.annotate({
      description: 'The exchange symbol that this item is traded under.',
    }),
    f: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    }),
    q: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      }),
    t: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
    y: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    }),
  }).fields,
  ...Schema.Struct({
    P: Schema.Number.annotate({ description: 'The ask price.' }),
    S: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ask size. This represents the number of shares sellers are offering at the given ask price.',
    }),
    X: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    c: Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
    ).annotate({
      description:
        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
    }),
    i: Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The indicator code.\n' }),
    ).annotate({
      description:
        'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
    }),
    p: Schema.Number.annotate({ description: 'The bid price.' }),
    s: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
    }),
    x: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    z: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
    }),
  }).fields,
}).annotate({ identifier: 'StocksV2NBBO' })

export type StocksV2NBBO = Schema.Schema.Type<typeof StocksV2NBBOSchema>

export const StocksV2NBBOsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          T: Schema.String.annotate({
            description: 'The exchange symbol that this item is traded under.',
          }),
          f: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          }),
          q: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            }),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
          y: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
        }).fields,
        ...Schema.Struct({
          P: Schema.Number.annotate({ description: 'The ask price.' }),
          S: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
          }),
          X: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          c: Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
          ).annotate({
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          }),
          i: Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The indicator code.\n' }),
          ).annotate({
            description:
              'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
          }),
          p: Schema.Number.annotate({ description: 'The bid price.' }),
          s: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
          }),
          x: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          z: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
          }),
        }).fields,
      }),
    ),
  ),
}).annotate({ identifier: 'StocksV2NBBOs' })

export type StocksV2NBBOs = Schema.Schema.Type<typeof StocksV2NBBOsSchema>

export const StocksV2TradeSchema = Schema.Struct({
  ...Schema.Struct({
    T: Schema.String.annotate({
      description: 'The exchange symbol that this item is traded under.',
    }),
    f: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    }),
    q: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      }),
    t: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
    y: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    }),
  }).fields,
  ...Schema.Struct({
    c: Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
    ).annotate({
      description:
        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
    }),
    e: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The trade correction indicator.\n',
    }),
    i: Schema.String.annotate({
      description:
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
    }),
    p: Schema.Number.annotate({
      description:
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
    }),
    r: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
    }),
    s: Schema.Number.annotate({ description: 'The size of a trade (also known as volume).\n' }),
    x: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    z: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
    }),
  }).fields,
}).annotate({ identifier: 'StocksV2Trade' })

export type StocksV2Trade = Schema.Schema.Type<typeof StocksV2TradeSchema>

export const StocksV2TradesSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          T: Schema.String.annotate({
            description: 'The exchange symbol that this item is traded under.',
          }),
          f: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          }),
          q: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            }),
          t: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
          y: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
        }).fields,
        ...Schema.Struct({
          c: Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The condition code.' }),
          ).annotate({
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          }),
          e: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The trade correction indicator.\n',
          }),
          i: Schema.String.annotate({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          }),
          p: Schema.Number.annotate({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          }),
          r: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
          }),
          s: Schema.Number.annotate({
            description: 'The size of a trade (also known as volume).\n',
          }),
          x: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          z: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
          }),
        }).fields,
      }),
    ),
  ),
}).annotate({ identifier: 'StocksV2Trades' })

export type StocksV2Trades = Schema.Schema.Type<typeof StocksV2TradesSchema>

export const SymbolPairSchema = Schema.String.annotate({
  description: 'The symbol pair that was evaluated from the request.',
}).annotate({ identifier: 'SymbolPair' })

export type SymbolPair = Schema.Schema.Type<typeof SymbolPairSchema>

export const TapeSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
  })
  .annotate({ identifier: 'Tape' })

export type Tape = Schema.Schema.Type<typeof TapeSchema>

export const TickerBaseSchema = Schema.Struct({
  ticker: Schema.String.annotate({
    description: 'The exchange symbol that this item is traded under.',
  }),
}).annotate({ identifier: 'TickerBase' })

export type TickerBase = Schema.Schema.Type<typeof TickerBaseSchema>

export const TickerResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        c: Schema.Number.annotate({
          description: 'The close price for the symbol in the given time period.',
        }),
        h: Schema.Number.annotate({
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: Schema.Number.annotate({
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: Schema.Number.annotate({
          description: 'The open price for the symbol in the given time period.',
        }),
        t: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: Schema.Number.annotate({
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The volume weighted average price.' }),
        ),
      }),
    ).annotate({ description: 'An array of results containing the requested data.' }),
  ),
}).annotate({ identifier: 'TickerResults' })

export type TickerResults = Schema.Schema.Type<typeof TickerResultsSchema>

export const TickerSymbolSchema = Schema.String.annotate({
  description: 'The exchange symbol that this item is traded under.',
}).annotate({ identifier: 'TickerSymbol' })

export type TickerSymbol = Schema.Schema.Type<typeof TickerSymbolSchema>

export const TimestampSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  })
  .annotate({ identifier: 'Timestamp' })

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const TimestampExchangeSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  })
  .annotate({ identifier: 'TimestampExchange' })

export type TimestampExchange = Schema.Schema.Type<typeof TimestampExchangeSchema>

export const TimestampSIPSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  })
  .annotate({ identifier: 'TimestampSIP' })

export type TimestampSIP = Schema.Schema.Type<typeof TimestampSIPSchema>

export const TimestampTRFSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  })
  .annotate({ identifier: 'TimestampTRF' })

export type TimestampTRF = Schema.Schema.Type<typeof TimestampTRFSchema>

export const TodaysChangeSchema = Schema.Number.annotate({
  description: 'The value of the change from the previous day.',
}).annotate({ identifier: 'TodaysChange' })

export type TodaysChange = Schema.Schema.Type<typeof TodaysChangeSchema>

export const TodaysChangePercSchema = Schema.Number.annotate({
  description: 'The percentage change since the previous day.',
}).annotate({ identifier: 'TodaysChangePerc' })

export type TodaysChangePerc = Schema.Schema.Type<typeof TodaysChangePercSchema>

export const TradeDetailsMapItemSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the trade detail item' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Actual type of the trade detail item' }),
  ),
}).annotate({ identifier: 'TradeDetailsMapItem' })

export type TradeDetailsMapItem = Schema.Schema.Type<typeof TradeDetailsMapItemSchema>

export const TradeExchangeSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'The exchange that this trade happened on.' })
  .annotate({ identifier: 'TradeExchange' })

export type TradeExchange = Schema.Schema.Type<typeof TradeExchangeSchema>

export const TradeIdSchema = Schema.String.annotate({
  description:
    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
}).annotate({ identifier: 'TradeId' })

export type TradeId = Schema.Schema.Type<typeof TradeIdSchema>

export const UpdatedSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'The last updated timestamp.' })
  .annotate({ identifier: 'Updated' })

export type Updated = Schema.Schema.Type<typeof UpdatedSchema>

export const V1LastBaseSchema = Schema.Struct({
  request_id: Schema.String.annotate({ description: 'A request id assigned by the server.' }),
  status: Schema.String.annotate({ description: "The status of this request's response." }),
  symbol: Schema.String.annotate({
    description: 'The exchange symbol that this item is traded under.',
  }),
}).annotate({ identifier: 'V1LastBase' })

export type V1LastBase = Schema.Schema.Type<typeof V1LastBaseSchema>

export const V2AggsBaseSchema = Schema.Struct({
  adjusted: Schema.Boolean.annotate({
    description: 'Whether or not this response was adjusted for splits.',
  }),
  queryCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of aggregates (minute or day) used to generate the response.',
  }),
  request_id: Schema.String.annotate({ description: 'A request id assigned by the server.' }),
  resultsCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results for this request.',
  }),
  status: Schema.String.annotate({ description: "The status of this request's response." }),
}).annotate({ identifier: 'V2AggsBase' })

export type V2AggsBase = Schema.Schema.Type<typeof V2AggsBaseSchema>

export const V2LastBaseSchema = Schema.Struct({
  request_id: Schema.String.annotate({ description: 'A request id assigned by the server.' }),
  status: Schema.String.annotate({ description: "The status of this request's response." }),
}).annotate({ identifier: 'V2LastBase' })

export type V2LastBase = Schema.Schema.Type<typeof V2LastBaseSchema>

export const V2TicksBaseSchema = Schema.Struct({
  db_latency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Latency in milliseconds for the query results from the database.',
    }),
  ),
  results_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of results for this request.',
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this query was executed successfully.',
    }),
  ),
  ticker: Schema.optionalKey(
    Schema.String.annotate({ description: 'The exchange symbol that this item is traded under.' }),
  ),
}).annotate({ identifier: 'V2TicksBase' })

export type V2TicksBase = Schema.Schema.Type<typeof V2TicksBaseSchema>

export const VolumeSchema = Schema.Number.annotate({
  description: 'The trading volume of the symbol in the given time period.',
}).annotate({ identifier: 'Volume' })

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const VolumeWeightSchema = Schema.Number.annotate({
  description: 'The volume weighted average price.',
}).annotate({ identifier: 'VolumeWeight' })

export type VolumeWeight = Schema.Schema.Type<typeof VolumeWeightSchema>

export const AggregateAdjustedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const AggregateDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AggregateLimitMax50000ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const AggregateMultiplierParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const AggregateSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['asc', 'desc'])),
)
export const AggregateTimeFromParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AggregateTimeToParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AggregateTimespanParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
  ),
)
export const CryptoTickerPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CryptoTickersQueryParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ForexTickerPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ForexTickersQueryParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const GeneralTickerPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncludeOTCParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const IndicesAggregateTimeFromParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const IndicesAggregateTimeToParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IndicesTickerPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitMax10000ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const LimitMax50000ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const LimitNoMaxParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const OptionsTickerPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ReverseOrderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const SnapshotDirectionParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['gainers', 'losers'])),
)
export const StocksTickerPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TickersQueryParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' }

export const ConflictResponse = { description: 'Parameter is invalid or incorrect.' }
export const DefaultErrorResponse = { description: 'Unexpected error' }
export const NotFoundResponse = { description: 'The specified resource was not found' }
export const UnauthorizedResponse = {
  description: 'Unauthorized - Check our API Key and account status',
}
