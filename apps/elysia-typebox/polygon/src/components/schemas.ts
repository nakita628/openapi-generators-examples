import { t } from 'elysia'

export const AdjustedSchema = t.Boolean({
  description: 'Whether or not this response was adjusted for splits.',
})

export const AskExchangeIdSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export const AskPriceSchema = t.Number({ format: 'double', description: 'The ask price.' })

export const AskSizeSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
})

export const BidExchangeIdSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export const BidPriceSchema = t.Number({ format: 'double', description: 'The bid price.' })

export const BidSizeSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
})

export const CloseSchema = t.Number({
  format: 'double',
  description: 'The close price for the symbol in the given time period.',
})

export const CloseIndicesSchema = t.Number({
  format: 'double',
  description: 'The close value for the symbol in the given time period.',
})

export const CompanySchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description:
        'Indicates if the security is actively listed.  If false, this means the company is no longer listed and cannot be traded.',
    }),
  ),
  bloomberg: t.Optional(t.String({ description: 'The Bloomberg guid for the symbol.' })),
  ceo: t.Optional(t.String({ description: "The name of the company's current CEO." })),
  cik: t.Optional(
    t.String({ description: 'The official CIK guid used for SEC database/filings.' }),
  ),
  country: t.Optional(t.String({ description: 'The country in which the company is registered.' })),
  description: t.Optional(
    t.String({ description: 'A description of the company and what they do/offer.' }),
  ),
  employees: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The approximate number of employees for the company.',
    }),
  ),
  exchange: t.Optional(t.String({ description: "The symbol's primary exchange." })),
  exchangeSymbol: t.Optional(
    t.String({ description: "The exchange code (id) of the symbol's primary exchange." }),
  ),
  figi: t.Optional(
    t.String({
      description:
        'The OpenFigi project guid for the symbol. (<a rel="nofollow" target="_blank" href="https://openfigi.com/">https://openfigi.com/</a>)',
    }),
  ),
  hq_address: t.Optional(
    t.String({ description: "The street address for the company's headquarters." }),
  ),
  hq_country: t.Optional(
    t.String({ description: "The country in which the company's headquarters is located." }),
  ),
  hq_state: t.Optional(
    t.String({ description: "The state in which the company's headquarters is located." }),
  ),
  industry: t.Optional(t.String({ description: 'The industry in which the company operates.' })),
  lei: t.Optional(
    t.String({
      description:
        'The Legal Entity Identifier (LEI) guid for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Legal_Entity_Identifier">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
    }),
  ),
  listdate: t.Optional(
    t.Date({ description: 'The date that the symbol was listed on the exchange.' }),
  ),
  logo: t.Optional(t.String({ description: "The URL of the entity's logo." })),
  marketcap: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The current market cap for the company.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the company/entity.' })),
  phone: t.Optional(
    t.String({
      description: 'The phone number for the company. This is usually a corporate contact number.',
    }),
  ),
  sector: t.Optional(
    t.String({ description: 'The sector of the indsutry in which the symbol operates.' }),
  ),
  sic: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Standard Industrial Classification (SIC) id for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Standard_Industrial_Classification">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
    }),
  ),
  similar: t.Optional(
    t.Array(t.String({ description: 'The exchange symbol that this item is traded under.' }), {
      description: 'A list of ticker symbols for similar companies.',
    }),
  ),
  symbol: t.Optional(
    t.String({ description: 'The exchange symbol that this item is traded under.' }),
  ),
  tags: t.Optional(t.Array(t.String({ description: 'A list of words related to the company.' }))),
  type: t.Optional(
    t.String({
      description:
        'The type or class of the security.  (<a alt="Full List of Ticker Types" href="https://massive.com/docs/rest/stocks/tickers/ticker-types">Full List of Ticker Types</a>)',
    }),
  ),
  updated: t.Optional(t.Date({ description: 'The last time this company record was updated.' })),
  url: t.Optional(t.String({ description: "The URL of the company's website" })),
})

export const ConditionTypeMapSchema = t.Object({
  condition: t.Optional(
    t.String({
      description:
        'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
    }),
  ),
})

export const ConditionsSchema = t.Array(
  t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
  {
    description:
      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
  },
)

export const ConditionsCryptoSchema = t.Array(
  t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
  {
    description:
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  },
)

export const CountSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The total number of results for this request.',
})

export const CryptoExchangeSchema = t.Array(
  t.Object({
    id: t.Integer({
      maximum: 9007199254740991,
      description:
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    market: t.String({
      description: 'Market data type this exchange contains ( crypto only currently )',
    }),
    name: t.String({ description: 'Name of the exchange' }),
    type: t.String({ description: 'Type of exchange feed' }),
    url: t.String({ description: 'URL of this exchange' }),
  }),
)

export const CryptoGroupedResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the end of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const CryptoHistoricTradesSchema = t.Object({
  day: t.Date({ description: 'The date that was evaluated from the request.' }),
  map: t.Object({}, { description: 'A map for shortened result keys.' }),
  msLatency: t.Integer({
    maximum: 9007199254740991,
    description: 'The milliseconds of latency for the query results.',
  }),
  symbol: t.String({ description: 'The symbol pair that was evaluated from the request.' }),
  ticks: t.Array(
    t.Object({
      c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
        description:
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      }),
      i: t.String({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
      p: t.Number({
        format: 'double',
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      s: t.Number({
        format: 'double',
        description: 'The size of a trade (also known as volume).\n',
      }),
      t: t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: t.Integer({
        maximum: 9007199254740991,
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
    }),
  ),
})

export const CryptoLastTradeSchema = t.Object({
  last: t.Optional(
    t.Object({
      conditions: t.Array(
        t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
        {
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        },
      ),
      exchange: t.Integer({
        maximum: 9007199254740991,
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
      price: t.Number({
        format: 'double',
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      size: t.Number({
        format: 'double',
        description: 'The size of a trade (also known as volume).\n',
      }),
      timestamp: t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    }),
  ),
  symbol: t.String({ description: 'The symbol pair that was evaluated from the request.' }),
})

export const CryptoOpenCloseSchema = t.Object({
  close: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  closingTrades: t.Array(
    t.Object({
      c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
        description:
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      }),
      i: t.String({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
      p: t.Number({
        format: 'double',
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      s: t.Number({
        format: 'double',
        description: 'The size of a trade (also known as volume).\n',
      }),
      t: t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: t.Integer({
        maximum: 9007199254740991,
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
    }),
    { description: 'An array of results containing the requested data.' },
  ),
  day: t.Date({ description: 'The date requested.' }),
  isUTC: t.Boolean({ description: 'Whether or not the timestamps are in UTC timezone.' }),
  open: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  openTrades: t.Array(
    t.Object({
      c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
        description:
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      }),
      i: t.String({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
      p: t.Number({
        format: 'double',
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      s: t.Number({
        format: 'double',
        description: 'The size of a trade (also known as volume).\n',
      }),
      t: t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: t.Integer({
        maximum: 9007199254740991,
        description:
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      }),
    }),
    { description: 'An array of results containing the requested data.' },
  ),
  symbol: t.String({ description: 'The symbol pair that was evaluated from the request.' }),
})

export const CryptoSnapshotMinuteSchema = t.Object({
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  n: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of transactions in the aggregate window.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  t: t.Integer({
    maximum: 9007199254740991,
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
})

export const CryptoSnapshotTickerSchema = t.Object({
  ticker: t.Optional(
    t.Object(
      {
        day: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          { description: 'The most recent daily bar for this ticker.' },
        ),
        fmv: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastTrade: t.Object(
          {
            c: t.Array(
              t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
              {
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              },
            ),
            i: t.String({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
            p: t.Number({
              format: 'double',
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
            s: t.Number({ description: 'The size (volume) of the trade.' }),
            t: t.Integer({
              maximum: 9007199254740991,
              description:
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
            }),
            x: t.Integer({
              maximum: 9007199254740991,
              description:
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            }),
          },
          { description: 'The most recent trade for this ticker.' },
        ),
        min: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            n: t.Integer({
              maximum: 9007199254740991,
              description: 'The number of transactions in the aggregate window.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            t: t.Integer({
              maximum: 9007199254740991,
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          { description: 'The most recent minute bar for this ticker.' },
        ),
        prevDay: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          { description: "The previous day's bar for this ticker." },
        ),
        ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        todaysChange: t.Number({
          format: 'double',
          description: 'The value of the change from the previous day.',
        }),
        todaysChangePerc: t.Number({
          format: 'double',
          description: 'The percentage change since the previous day.',
        }),
        updated: t.Integer({
          maximum: 9007199254740991,
          description: 'The last updated timestamp.',
        }),
      },
      { description: 'Contains the requested snapshot data for the specified ticker.' },
    ),
  ),
})

export const CryptoSnapshotTickerFullBookSchema = t.Object({
  data: t.Optional(
    t.Object({
      askCount: t.Number({
        format: 'double',
        description: 'The combined total number of asks in the book.',
      }),
      asks: t.Array(
        t.Object({
          p: t.Number({ format: 'double', description: 'The price of this book level.' }),
          x: t.Object(
            {},
            {
              description:
                'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
            },
          ),
        }),
      ),
      bidCount: t.Number({
        format: 'double',
        description: 'The combined total number of bids in the book.',
      }),
      bids: t.Array(
        t.Object({
          p: t.Number({ format: 'double', description: 'The price of this book level.' }),
          x: t.Object(
            {},
            {
              description:
                'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
            },
          ),
        }),
      ),
      spread: t.Number({
        format: 'double',
        description: 'The difference between the best bid and the best ask price across exchanges.',
      }),
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
      updated: t.Integer({ maximum: 9007199254740991, description: 'The last updated timestamp.' }),
    }),
  ),
})

export const CryptoSnapshotTickersSchema = t.Object({
  tickers: t.Optional(
    t.Array(
      t.Object({
        day: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          { description: 'The most recent daily bar for this ticker.' },
        ),
        fmv: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastTrade: t.Object(
          {
            c: t.Array(
              t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
              {
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              },
            ),
            i: t.String({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
            p: t.Number({
              format: 'double',
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
            s: t.Number({ description: 'The size (volume) of the trade.' }),
            t: t.Integer({
              maximum: 9007199254740991,
              description:
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
            }),
            x: t.Integer({
              maximum: 9007199254740991,
              description:
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            }),
          },
          { description: 'The most recent trade for this ticker.' },
        ),
        min: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            n: t.Integer({
              maximum: 9007199254740991,
              description: 'The number of transactions in the aggregate window.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            t: t.Integer({
              maximum: 9007199254740991,
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          { description: 'The most recent minute bar for this ticker.' },
        ),
        prevDay: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          { description: "The previous day's bar for this ticker." },
        ),
        ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        todaysChange: t.Number({
          format: 'double',
          description: 'The value of the change from the previous day.',
        }),
        todaysChangePerc: t.Number({
          format: 'double',
          description: 'The percentage change since the previous day.',
        }),
        updated: t.Integer({
          maximum: 9007199254740991,
          description: 'The last updated timestamp.',
        }),
      }),
      { description: 'An array of snapshot data for the specified tickers.' },
    ),
  ),
})

export const CryptoTickSchema = t.Object({
  c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
    description:
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  }),
  i: t.String({
    description:
      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
  }),
  p: t.Number({
    format: 'double',
    description:
      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
  }),
  s: t.Number({ format: 'double', description: 'The size of a trade (also known as volume).\n' }),
  t: t.Integer({
    maximum: 9007199254740991,
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  x: t.Integer({
    maximum: 9007199254740991,
    description:
      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  }),
})

export const CryptoTradeExchangeSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
})

export const DateSchema = t.Union([t.Date(), t.Date()])

export const ExchangeSchema = t.Array(
  t.Object({
    code: t.Optional(
      t.String({
        description:
          'A unique identifier for the exchange internal to Massive.  This is not an industry code or ISO standard.',
      }),
    ),
    id: t.Optional(t.Number({ description: 'The ID of the exchange.' })),
    market: t.Optional(
      t.String({ description: 'The market data type that this exchange contains.' }),
    ),
    mic: t.Optional(
      t.String({
        description:
          'The Market Identification Code or MIC as defined in ISO 10383 (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Market_Identifier_Code">https://en.wikipedia.org/wiki/Market_Identifier_Code</a>).',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the exchange.' })),
    tape: t.Optional(t.String({ description: 'The tape id of the exchange.' })),
    type: t.Optional(
      t.String({
        description:
          'The type of exchange.\n- TRF = Trade Reporting Facility\n- exchange = Reporting exchange on the tape\n',
      }),
    ),
  }),
)

export const ExchangeIdSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export const FinancialSchema = t.Object({
  cashChange: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7202000000 })),
  cashFlow: t.Optional(t.Integer({ maximum: 9007199254740991, example: 28293000000 })),
  costOfRevenue: t.Optional(t.Integer({ maximum: 9007199254740991, example: 54381000000 })),
  currentAssets: t.Optional(t.Integer({ maximum: 9007199254740991, example: 143810000000 })),
  currentCash: t.Optional(t.Integer({ maximum: 9007199254740991, example: 27491000000 })),
  currentDebt: t.Optional(t.Integer({ maximum: 9007199254740991, example: 18478000000 })),
  grossProfit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 33912000000 })),
  netIncome: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20065000000 })),
  operatingExpense: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7638000000 })),
  operatingGainsLosses: t.Optional(t.Number()),
  operatingIncome: t.Optional(t.Integer({ maximum: 9007199254740991, example: 26274000000 })),
  operatingRevenue: t.Optional(t.Integer({ maximum: 9007199254740991, example: 88293000000 })),
  reportDate: t.Date({ example: '2017-12-31T00:00:00.000Z', description: 'Report Date' }),
  reportDateStr: t.String({ example: '2017-12-31', description: 'Report date as non date format' }),
  researchAndDevelopment: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3407000000 })),
  shareholderEquity: t.Optional(t.Integer({ maximum: 9007199254740991, example: 140199000000 })),
  symbol: t.String({ example: 'AAPL', description: 'Stock Symbol' }),
  totalAssets: t.Optional(t.Integer({ maximum: 9007199254740991, example: 406794000000 })),
  totalCash: t.Optional(t.Integer({ maximum: 9007199254740991, example: 77153000000 })),
  totalDebt: t.Optional(t.Integer({ maximum: 9007199254740991, example: 122400000000 })),
  totalLiabilities: t.Optional(t.Integer({ maximum: 9007199254740991, example: 266595000000 })),
  totalRevenue: t.Optional(t.Integer({ maximum: 9007199254740991, example: 88293000000 })),
})

export const FinancialsSchema = t.Object(
  {
    EBITDAMargin: t.Optional(t.Number({ format: 'double' })),
    accumulatedOtherComprehensiveIncome: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    accumulatedRetainedEarningsDeficit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    assetTurnover: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    assets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    assetsAverage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    assetsCurrent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    assetsNonCurrent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    averageEquity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    bookValuePerShare: t.Optional(t.Number({ format: 'double' })),
    calendarDate: t.Optional(t.Date({ example: '2019-03-31' })),
    capitalExpenditure: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cashAndEquivalents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cashAndEquivalentsUSD: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    consolidatedIncome: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    costOfRevenue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    currentLiabilities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    currentRatio: t.Optional(t.Number({ format: 'double' })),
    debt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    debtCurrent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    debtNonCurrent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    debtToEquityRatio: t.Optional(t.Number({ format: 'double' })),
    debtUSD: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deferredRevenue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deposits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    depreciationAmortizationAndAccretion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dividendYield: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dividendsPerBasicCommonShare: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    earningBeforeInterestTaxes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    earningBeforeInterestTaxesUSD: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    earningsBeforeInterestTaxesDepreciationAmortization: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    earningsBeforeInterestTaxesDepreciationAmortizationUSD: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    earningsBeforeTax: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    earningsPerBasicShare: t.Optional(t.Number({ format: 'double' })),
    earningsPerBasicShareUSD: t.Optional(t.Number({ format: 'double' })),
    earningsPerDilutedShare: t.Optional(t.Number({ format: 'double' })),
    effectOfExchangeRateChangesOnCash: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enterpriseValue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enterpriseValueOverEBIT: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enterpriseValueOverEBITDA: t.Optional(t.Number({ format: 'double' })),
    foreignCurrencyUSDExchangeRate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    freeCashFlow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    freeCashFlowPerShare: t.Optional(t.Number({ format: 'double' })),
    goodwillAndIntangibleAssets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    grossMargin: t.Optional(t.Number({ format: 'double' })),
    grossProfit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    incomeTaxExpense: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    interestExpense: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    inventory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    investedCapital: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    investedCapitalAverage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    investments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    investmentsCurrent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    investmentsNonCurrent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    issuanceDebtSecurities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    issuanceEquityShares: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    liabilitiesNonCurrent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    marketCapitalization: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netCashFlow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netCashFlowBusinessAcquisitionsDisposals: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netCashFlowFromFinancing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netCashFlowFromInvesting: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netCashFlowFromOperations: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netCashFlowInvestmentAcquisitionsDisposals: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    netIncome: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netIncomeCommonStock: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netIncomeCommonStockUSD: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netIncomeToNonControllingInterests: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    netLossIncomeFromDiscontinuedOperations: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    operatingExpenses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    operatingIncome: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    paymentDividendsOtherCashDistributions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    payoutRatio: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    period: t.Optional(
      t.UnionEnum(['Q', 'T', 'QA', 'TA', 'Y', 'YA'], {
        example: 'Q',
        description: 'Reporting period.',
        default: undefined,
      }),
    ),
    preferredDividendsIncomeStatementImpact: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    priceEarnings: t.Optional(t.Number({ format: 'double' })),
    priceSales: t.Optional(t.Number({ format: 'double' })),
    priceToBookValue: t.Optional(t.Number({ format: 'double' })),
    priceToEarningsRatio: t.Optional(t.Number({ format: 'double' })),
    priceToSalesRatio: t.Optional(t.Number({ format: 'double' })),
    profitMargin: t.Optional(t.Number({ format: 'double' })),
    propertyPlantEquipmentNet: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reportPeriod: t.Optional(t.Date({ example: '2019-03-31' })),
    researchAndDevelopmentExpense: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    returnOnAverageAssets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    returnOnAverageEquity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    returnOnInvestedCapital: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    returnOnSales: t.Optional(t.Number({ format: 'double' })),
    revenues: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    revenuesUSD: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    salesPerShare: t.Optional(t.Number({ format: 'double' })),
    sellingGeneralAndAdministrativeExpense: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    shareBasedCompensation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    shareFactor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sharePriceAdjustedClose: t.Optional(t.Number({ format: 'double' })),
    shareholdersEquity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    shareholdersEquityUSD: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    shares: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tangibleAssetValue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tangibleAssetsBookValuePerShare: t.Optional(t.Number({ format: 'double' })),
    taxAssets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    taxLiabilities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    totalLiabilities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tradeAndNonTradePayables: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tradeAndNonTradeReceivables: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated: t.Optional(t.Date({ example: '1999-03-28' })),
    weightedAverageShares: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    weightedAverageSharesDiluted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    workingCapital: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Financials' },
)

export const FmvSchema = t.Number({
  format: 'double',
  description:
    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
})

export const ForexConversionSchema = t.Object({
  converted: t.Number({ format: 'double', description: 'The result of the conversion.' }),
  from: t.String({ description: 'The "from" currency symbol.' }),
  initialAmount: t.Number({ format: 'double', description: 'The amount to convert.' }),
  last: t.Optional(
    t.Object({
      ask: t.Number({ format: 'double', description: 'The ask price.' }),
      bid: t.Number({ format: 'double', description: 'The bid price.' }),
      exchange: t.Integer({
        maximum: 9007199254740991,
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
      timestamp: t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    }),
  ),
  to: t.String({ description: 'The "to" currency symbol.' }),
})

export const ForexExchangeIdSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export const ForexGroupedResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the end of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const ForexHistoricTradesSchema = t.Object({
  day: t.Date({ description: 'The date that was evaluated from the request.' }),
  map: t.Object({}, { description: 'A map for shortened result keys.' }),
  msLatency: t.Integer({
    maximum: 9007199254740991,
    description: 'The milliseconds of latency for the query results.',
  }),
  pair: t.String({ description: 'The currency pair that was evaluated from the request.' }),
  ticks: t.Array(
    t.Object({
      a: t.Number({ format: 'double', description: 'The ask price.' }),
      b: t.Number({ format: 'double', description: 'The bid price.' }),
      t: t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
      x: t.Integer({
        maximum: 9007199254740991,
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
    }),
  ),
})

export const ForexPairLastQuoteSchema = t.Object({
  last: t.Optional(
    t.Object({
      ask: t.Number({ format: 'double', description: 'The ask price.' }),
      bid: t.Number({ format: 'double', description: 'The bid price.' }),
      exchange: t.Integer({
        maximum: 9007199254740991,
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
      timestamp: t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    }),
  ),
  symbol: t.String({ description: 'The symbol pair that was evaluated from the request.' }),
})

export const ForexPreviousCloseSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const ForexSnapshotLastQuoteSchema = t.Object({
  a: t.Number({ format: 'double', description: 'The ask price.' }),
  b: t.Number({ format: 'double', description: 'The bid price.' }),
  t: t.Integer({
    maximum: 9007199254740991,
    description: 'The millisecond accuracy timestamp of the quote.',
  }),
  x: t.Integer({
    maximum: 9007199254740991,
    description: 'The exchange ID on which this quote happened.',
  }),
})

export const ForexSnapshotPrevDaySchema = t.Object({
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
})

export const ForexSnapshotTickerSchema = t.Object({
  ticker: t.Optional(
    t.Object(
      {
        day: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
          },
          {
            description:
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
          },
        ),
        fmv: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastQuote: t.Object(
          {
            a: t.Number({ format: 'double', description: 'The ask price.' }),
            b: t.Number({ format: 'double', description: 'The bid price.' }),
            t: t.Integer({
              maximum: 9007199254740991,
              description: 'The millisecond accuracy timestamp of the quote.',
            }),
            x: t.Integer({
              maximum: 9007199254740991,
              description: 'The exchange ID on which this quote happened.',
            }),
          },
          { description: 'The most recent quote for this ticker.' },
        ),
        min: t.Object(
          {
            c: t.Optional(
              t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
            ),
            h: t.Optional(
              t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
            ),
            l: t.Optional(
              t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
            ),
            n: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The number of transactions in the aggregate window.',
              }),
            ),
            o: t.Optional(
              t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
            ),
            t: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            ),
            v: t.Optional(
              t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
            ),
          },
          { description: 'The most recent minute bar for this ticker.' },
        ),
        prevDay: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          {
            description:
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
          },
        ),
        ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        todaysChange: t.Number({
          format: 'double',
          description: 'The value of the change from the previous day.',
        }),
        todaysChangePerc: t.Number({
          format: 'double',
          description: 'The percentage change since the previous day.',
        }),
        updated: t.Integer({
          maximum: 9007199254740991,
          description: 'The last updated timestamp.',
        }),
      },
      { description: 'Contains the requested snapshot data for the specified ticker.' },
    ),
  ),
})

export const ForexSnapshotTickersSchema = t.Object({
  tickers: t.Optional(
    t.Array(
      t.Object({
        day: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
          },
          {
            description:
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
          },
        ),
        fmv: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastQuote: t.Object(
          {
            a: t.Number({ format: 'double', description: 'The ask price.' }),
            b: t.Number({ format: 'double', description: 'The bid price.' }),
            t: t.Integer({
              maximum: 9007199254740991,
              description: 'The millisecond accuracy timestamp of the quote.',
            }),
            x: t.Integer({
              maximum: 9007199254740991,
              description: 'The exchange ID on which this quote happened.',
            }),
          },
          { description: 'The most recent quote for this ticker.' },
        ),
        min: t.Object(
          {
            c: t.Optional(
              t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
            ),
            h: t.Optional(
              t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
            ),
            l: t.Optional(
              t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
            ),
            n: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The number of transactions in the aggregate window.',
              }),
            ),
            o: t.Optional(
              t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
            ),
            t: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            ),
            v: t.Optional(
              t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
            ),
          },
          { description: 'The most recent minute bar for this ticker.' },
        ),
        prevDay: t.Object(
          {
            c: t.Number({
              format: 'double',
              description: 'The close price for the symbol in the given time period.',
            }),
            h: t.Number({
              format: 'double',
              description: 'The highest price for the symbol in the given time period.',
            }),
            l: t.Number({
              format: 'double',
              description: 'The lowest price for the symbol in the given time period.',
            }),
            o: t.Number({
              format: 'double',
              description: 'The open price for the symbol in the given time period.',
            }),
            v: t.Number({
              format: 'double',
              description: 'The trading volume of the symbol in the given time period.',
            }),
            vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
          },
          {
            description:
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
          },
        ),
        ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        todaysChange: t.Number({
          format: 'double',
          description: 'The value of the change from the previous day.',
        }),
        todaysChangePerc: t.Number({
          format: 'double',
          description: 'The percentage change since the previous day.',
        }),
        updated: t.Integer({
          maximum: 9007199254740991,
          description: 'The last updated timestamp.',
        }),
      }),
      { description: 'An array of snapshot data for the specified tickers.' },
    ),
  ),
})

export const ForexTickerResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const HighSchema = t.Number({
  format: 'double',
  description: 'The highest price for the symbol in the given time period.',
})

export const HighIndicesSchema = t.Number({
  format: 'double',
  description: 'The highest value for the symbol in the given time period.',
})

export const IndexAggsBaseSchema = t.Object({
  queryCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of aggregates (minute or day) used to generate the response.',
  }),
  request_id: t.String({ description: 'A request id assigned by the server.' }),
  resultsCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The total number of results for this request.',
  }),
  status: t.String({ description: "The status of this request's response." }),
})

export const IndicatorsSchema = t.Array(
  t.Integer({ maximum: 9007199254740991, description: 'The indicator code.\n' }),
  {
    description:
      'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
  },
)

export const IndicesGroupedResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        c: t.Number({
          format: 'double',
          description: 'The close value for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest value for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest value for the symbol in the given time period.',
        }),
        o: t.Number({
          format: 'double',
          description: 'The open value for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const IndicesOpenCloseSchema = t.Object({
  afterHours: t.Optional(
    t.Number({
      format: 'double',
      description: 'The close value of the ticker symbol in after hours trading.',
    }),
  ),
  close: t.Number({
    format: 'double',
    description: 'The close value for the symbol in the given time period.',
  }),
  from: t.Date({ description: 'The requested date.' }),
  high: t.Number({
    format: 'double',
    description: 'The highest value for the symbol in the given time period.',
  }),
  low: t.Number({
    format: 'double',
    description: 'The lowest value for the symbol in the given time period.',
  }),
  open: t.Number({
    format: 'double',
    description: 'The open value for the symbol in the given time period.',
  }),
  preMarket: t.Optional(
    t.Number({
      format: 'double',
      description: 'The open value of the ticker symbol in pre-market trading.',
    }),
  ),
  status: t.String({ description: "The status of this request's response." }),
  symbol: t.String({ description: 'The exchange symbol that this item is traded under.' }),
})

export const IndicesPreviousCloseResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Number({
          format: 'double',
          description: 'The close value for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest value for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest value for the symbol in the given time period.',
        }),
        o: t.Number({
          format: 'double',
          description: 'The open value for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const IndicesTickerResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        c: t.Number({
          format: 'double',
          description: 'The close value for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest value for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest value for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open value for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const LocalesSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        locale: t.Optional(t.String({ description: 'An abbreviated country name.' })),
        name: t.Optional(t.String({ description: 'The name of the country.' })),
      }),
    ),
  ),
})

export const LowSchema = t.Number({
  format: 'double',
  description: 'The lowest price for the symbol in the given time period.',
})

export const LowIndicesSchema = t.Number({
  format: 'double',
  description: 'The lowest value for the symbol in the given time period.',
})

export const MapSchema = t.Object(
  {
    key: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String({ description: 'The descriptive name of this results key' })),
          type: t.Optional(
            t.UnionEnum(['string', 'int', 'int64', 'float64'], {
              description: 'The data type of this results key',
              default: undefined,
            }),
          ),
        },
        { description: 'A dynamic key from the results set' },
      ),
    ),
  },
  {
    description:
      'A mapping of the keys returned in the results to their descriptive name and data types.',
  },
)

export const MarketHolidaySchema = t.Array(
  t.Object({
    close: t.Optional(
      t.Date({ description: "The market close time on the holiday (if it's not closed)." }),
    ),
    date: t.Date({ description: 'The date of the holiday.' }),
    exchange: t.String({ description: 'Which market the record is for.' }),
    name: t.String({ description: 'The name of the holiday.' }),
    open: t.Optional(
      t.Date({ description: "The market open time on the holiday (if it's not closed)." }),
    ),
    status: t.String({ description: 'The status of the market on the holiday.' }),
  }),
  { description: 'An array of upcoming market holidays and their corresponding dates.' },
)

export const MarketStatusSchema = t.Object({
  afterHours: t.Optional(
    t.Boolean({ description: 'Whether or not the market is in post-market hours.' }),
  ),
  currencies: t.Optional(
    t.Object({
      crypto: t.Optional(t.String({ description: 'The status of the crypto market.' })),
      fx: t.Optional(t.String({ description: 'The status of the forex market.' })),
    }),
  ),
  earlyHours: t.Optional(
    t.Boolean({ description: 'Whether or not the market is in pre-market hours.' }),
  ),
  exchanges: t.Optional(
    t.Object({
      nasdaq: t.Optional(t.String({ description: 'The status of the Nasdaq market.' })),
      nyse: t.Optional(t.String({ description: 'The status of the NYSE market.' })),
      otc: t.Optional(t.String({ description: 'The status of the OTC market.' })),
    }),
  ),
  market: t.Optional(t.String({ description: 'The status of the market as a whole.' })),
  serverTime: t.Optional(t.Date({ description: 'The current time of the server.' })),
})

export const MarketsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        desc: t.Optional(t.String({ description: 'A description of the market.' })),
        market: t.Optional(t.String({ description: 'The name of the market.' })),
      }),
      { description: 'A list of supported markets.' },
    ),
  ),
})

export const MsLatencySchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The milliseconds of latency for the query results.',
})

export const NewsSchema = t.Array(
  t.Object({
    image: t.Optional(
      t.String({ description: 'A URL of the image for the news article, if found.' }),
    ),
    keywords: t.Optional(
      t.Array(t.String({ description: 'Common keywords of the news article.' }), {
        description: 'A list of common keywords related to the news article.',
      }),
    ),
    source: t.Optional(t.String({ description: 'The publication source of the article.' })),
    summary: t.Optional(t.String({ description: 'A summary of the news article.' })),
    symbols: t.Optional(
      t.Array(t.String({ description: 'The exchange symbol that this item is traded under.' }), {
        description: 'A list of ticker symbols relating to the article.',
      }),
    ),
    timestamp: t.Optional(t.Date({ description: 'The timestamp of the news article.' })),
    title: t.Optional(t.String({ description: 'The title of the news article.' })),
    url: t.Optional(
      t.String({ description: 'A direct link to the news article from its source publication.' }),
    ),
  }),
)

export const NumberOfItemsSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of transactions in the aggregate window.',
})

export const OTCSchema = t.Boolean({
  description:
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
})

export const OpenSchema = t.Number({
  format: 'double',
  description: 'The open price for the symbol in the given time period.',
})

export const OpenIndicesSchema = t.Number({
  format: 'double',
  description: 'The open value for the symbol in the given time period.',
})

export const PaginationHooksBaseSchema = t.Object({
  next_url: t.Optional(
    t.String({ description: 'If present, this value can be used to fetch the next page of data.' }),
  ),
})

export const PreviousCloseResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const PriceSchema = t.Number({
  format: 'double',
  description:
    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
})

export const QueryCountSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of aggregates (minute or day) used to generate the response.',
})

export const RatingSectionSchema = t.Object({
  current: t.Number({ example: 0, description: 'Analyst Rating at current month' }),
  month1: t.Number({ example: 1, description: 'Analyst Ratings at 1 month in the future' }),
  month2: t.Number({ example: 3, description: 'Analyst Ratings at 2 month in the future' }),
  month3: t.Number({ example: 4, description: 'Analyst Ratings at 3 month in the future' }),
  month4: t.Optional(
    t.Number({ example: 3, description: 'Analyst Ratings at 4 month in the future' }),
  ),
  month5: t.Optional(
    t.Number({ example: 2, description: 'Analyst Ratings at 5 month in the future' }),
  ),
})

export const RequestIDSchema = t.String({ description: 'A request id assigned by the server.' })

export const RequestIdBaseSchema = t.Object({
  request_id: t.String({ description: 'A request id assigned by the server.' }),
})

export const SequenceNumberSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description:
    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
})

export const SizeSchema = t.Number({
  format: 'double',
  description: 'The size of a trade (also known as volume).\n',
})

export const SnapshotMinOHLCVSchema = t.Object({
  c: t.Optional(
    t.Number({
      format: 'double',
      description: 'The close price for the symbol in the given time period.',
    }),
  ),
  h: t.Optional(
    t.Number({
      format: 'double',
      description: 'The highest price for the symbol in the given time period.',
    }),
  ),
  l: t.Optional(
    t.Number({
      format: 'double',
      description: 'The lowest price for the symbol in the given time period.',
    }),
  ),
  n: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of transactions in the aggregate window.',
    }),
  ),
  o: t.Optional(
    t.Number({
      format: 'double',
      description: 'The open price for the symbol in the given time period.',
    }),
  ),
  t: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The Unix millisecond timestamp for the start of the aggregate window.',
    }),
  ),
  v: t.Optional(
    t.Number({
      format: 'double',
      description: 'The trading volume of the symbol in the given time period.',
    }),
  ),
})

export const SnapshotOHLCVSchema = t.Object({
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
})

export const SnapshotOHLCVVWSchema = t.Object({
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
})

export const SnapshotOHLCVVWOtcSchema = t.Object({
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  dv: t.Optional(
    t.String({ description: 'The volume including fractional shares, respresented as a string.' }),
  ),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: t.Optional(
    t.Boolean({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
})

export const StandardBaseSchema = t.Intersect([
  t.Object({ request_id: t.String({ description: 'A request id assigned by the server.' }) }),
  t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results for this request.',
      }),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
])

export const StatusSchema = t.String({ description: "The status of this request's response." })

export const StatusBaseSchema = t.Object({
  status: t.String({ description: "The status of this request's response." }),
})

export const StatusCountBaseSchema = t.Object({
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of results for this request.',
    }),
  ),
  status: t.String({ description: "The status of this request's response." }),
})

export const StockSymbolSchema = t.String({
  description: 'The exchange symbol that this item is traded under.',
})

export const StocksGroupedResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        otc: t.Optional(
          t.Boolean({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          }),
        ),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the end of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const StocksOpenCloseSchema = t.Object({
  afterHours: t.Optional(
    t.Number({
      format: 'double',
      description: 'The close price of the ticker symbol in after hours trading.',
    }),
  ),
  close: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  from: t.Date({ description: 'The requested date.' }),
  high: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  low: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  open: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: t.Optional(
    t.Boolean({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  preMarket: t.Optional(
    t.Number({
      format: 'double',
      description: 'The open price of the ticker symbol in pre-market trading.',
    }),
  ),
  status: t.String({ description: "The status of this request's response." }),
  symbol: t.String({ description: 'The exchange symbol that this item is traded under.' }),
  volume: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
})

export const StocksSnapshotLastQuoteSchema = t.Object({
  P: t.Number({ format: 'double', description: 'The ask price.' }),
  S: t.Integer({ maximum: 9007199254740991, description: 'The ask size in lots.' }),
  p: t.Number({ format: 'double', description: 'The bid price.' }),
  s: t.Integer({ maximum: 9007199254740991, description: 'The bid size in lots.' }),
  t: t.Integer({
    maximum: 9007199254740991,
    description:
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  }),
})

export const StocksSnapshotMinuteSchema = t.Object({
  av: t.Integer({ maximum: 9007199254740991, description: 'The accumulated volume.' }),
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  dav: t.String({
    description: 'The accumulated volume including fractional shares, respresented as a string.',
  }),
  dv: t.Optional(
    t.String({ description: 'The volume including fractional shares, respresented as a string.' }),
  ),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  n: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of transactions in the aggregate window.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  t: t.Integer({
    maximum: 9007199254740991,
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
})

export const StocksSnapshotMinuteOTCSchema = t.Object({
  av: t.Integer({ maximum: 9007199254740991, description: 'The accumulated volume.' }),
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  dav: t.String({
    description: 'The accumulated volume including fractional shares, respresented as a string.',
  }),
  dv: t.Optional(
    t.String({ description: 'The volume including fractional shares, respresented as a string.' }),
  ),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  n: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of transactions in the aggregate window.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: t.Optional(
    t.Boolean({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  t: t.Integer({
    maximum: 9007199254740991,
    description: 'The Unix millisecond timestamp for the start of the aggregate window.',
  }),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
})

export const StocksSnapshotPrevDaySchema = t.Object({
  c: t.Number({
    format: 'double',
    description: 'The close price for the symbol in the given time period.',
  }),
  h: t.Number({
    format: 'double',
    description: 'The highest price for the symbol in the given time period.',
  }),
  l: t.Number({
    format: 'double',
    description: 'The lowest price for the symbol in the given time period.',
  }),
  o: t.Number({
    format: 'double',
    description: 'The open price for the symbol in the given time period.',
  }),
  otc: t.Optional(
    t.Boolean({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    }),
  ),
  v: t.Number({
    format: 'double',
    description: 'The trading volume of the symbol in the given time period.',
  }),
  vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
})

export const StocksSnapshotTickerSchema = t.Object({
  ticker: t.Optional(
    t.Object(
      {
        day: t.Optional(
          t.Object(
            {
              c: t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
              dv: t.Optional(
                t.String({
                  description: 'The volume including fractional shares, respresented as a string.',
                }),
              ),
              h: t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
              otc: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                }),
              ),
              v: t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent daily bar for this ticker.' },
          ),
        ),
        fmv: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastQuote: t.Optional(
          t.Object(
            {
              P: t.Number({ format: 'double', description: 'The ask price.' }),
              S: t.Integer({ maximum: 9007199254740991, description: 'The ask size in lots.' }),
              p: t.Number({ format: 'double', description: 'The bid price.' }),
              s: t.Integer({ maximum: 9007199254740991, description: 'The bid size in lots.' }),
              t: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
            },
            {
              description:
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            },
          ),
        ),
        lastTrade: t.Optional(
          t.Object(
            {
              c: t.Array(
                t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
                {
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                },
              ),
              ds: t.String({
                description:
                  'The size of the trade including fractional shares, respresented as a string.',
              }),
              i: t.String({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
              p: t.Number({
                format: 'double',
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
              s: t.Integer({
                maximum: 9007199254740991,
                description: 'The size (volume) of the trade.',
              }),
              t: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
              x: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
            },
            {
              description:
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            },
          ),
        ),
        min: t.Optional(
          t.Object(
            {
              av: t.Integer({ maximum: 9007199254740991, description: 'The accumulated volume.' }),
              c: t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
              dav: t.String({
                description:
                  'The accumulated volume including fractional shares, respresented as a string.',
              }),
              dv: t.Optional(
                t.String({
                  description: 'The volume including fractional shares, respresented as a string.',
                }),
              ),
              h: t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
              n: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of transactions in the aggregate window.',
              }),
              o: t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
              otc: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                }),
              ),
              t: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
              v: t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent minute bar for this ticker.' },
          ),
        ),
        prevDay: t.Optional(
          t.Object(
            {
              c: t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
              h: t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
              otc: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                }),
              ),
              v: t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
            },
            { description: "The previous day's bar for this ticker." },
          ),
        ),
        ticker: t.Optional(
          t.String({ description: 'The exchange symbol that this item is traded under.' }),
        ),
        todaysChange: t.Optional(
          t.Number({
            format: 'double',
            description: 'The value of the change from the previous day.',
          }),
        ),
        todaysChangePerc: t.Optional(
          t.Number({
            format: 'double',
            description: 'The percentage change since the previous day.',
          }),
        ),
        updated: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'The last updated timestamp.' }),
        ),
      },
      { description: 'Contains the requested snapshot data for the specified ticker.' },
    ),
  ),
})

export const StocksSnapshotTickersSchema = t.Object({
  tickers: t.Optional(
    t.Array(
      t.Object({
        day: t.Optional(
          t.Object(
            {
              c: t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
              dv: t.Optional(
                t.String({
                  description: 'The volume including fractional shares, respresented as a string.',
                }),
              ),
              h: t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
              otc: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                }),
              ),
              v: t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent daily bar for this ticker.' },
          ),
        ),
        fmv: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          }),
        ),
        lastQuote: t.Optional(
          t.Object(
            {
              P: t.Number({ format: 'double', description: 'The ask price.' }),
              S: t.Integer({ maximum: 9007199254740991, description: 'The ask size in lots.' }),
              p: t.Number({ format: 'double', description: 'The bid price.' }),
              s: t.Integer({ maximum: 9007199254740991, description: 'The bid size in lots.' }),
              t: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
            },
            {
              description:
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            },
          ),
        ),
        lastTrade: t.Optional(
          t.Object(
            {
              c: t.Array(
                t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
                {
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                },
              ),
              ds: t.String({
                description:
                  'The size of the trade including fractional shares, respresented as a string.',
              }),
              i: t.String({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
              p: t.Number({
                format: 'double',
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
              s: t.Integer({
                maximum: 9007199254740991,
                description: 'The size (volume) of the trade.',
              }),
              t: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
              x: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
            },
            {
              description:
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            },
          ),
        ),
        min: t.Optional(
          t.Object(
            {
              av: t.Integer({ maximum: 9007199254740991, description: 'The accumulated volume.' }),
              c: t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
              dav: t.String({
                description:
                  'The accumulated volume including fractional shares, respresented as a string.',
              }),
              dv: t.Optional(
                t.String({
                  description: 'The volume including fractional shares, respresented as a string.',
                }),
              ),
              h: t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
              n: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of transactions in the aggregate window.',
              }),
              o: t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
              otc: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                }),
              ),
              t: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
              v: t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent minute bar for this ticker.' },
          ),
        ),
        prevDay: t.Optional(
          t.Object(
            {
              c: t.Number({
                format: 'double',
                description: 'The close price for the symbol in the given time period.',
              }),
              h: t.Number({
                format: 'double',
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: t.Number({
                format: 'double',
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: t.Number({
                format: 'double',
                description: 'The open price for the symbol in the given time period.',
              }),
              otc: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                }),
              ),
              v: t.Number({
                format: 'double',
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: t.Number({ format: 'double', description: 'The volume weighted average price.' }),
            },
            { description: "The previous day's bar for this ticker." },
          ),
        ),
        ticker: t.Optional(
          t.String({ description: 'The exchange symbol that this item is traded under.' }),
        ),
        todaysChange: t.Optional(
          t.Number({
            format: 'double',
            description: 'The value of the change from the previous day.',
          }),
        ),
        todaysChangePerc: t.Optional(
          t.Number({
            format: 'double',
            description: 'The percentage change since the previous day.',
          }),
        ),
        updated: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'The last updated timestamp.' }),
        ),
      }),
      { description: 'An array of snapshot data for the specified tickers.' },
    ),
  ),
})

export const StocksTickerResultsOTCSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        otc: t.Optional(
          t.Boolean({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          }),
        ),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const StocksV2BaseSchema = t.Object({
  T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
  f: t.Integer({
    maximum: 9007199254740991,
    description:
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  }),
  q: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
  }),
  t: t.Integer({
    maximum: 9007199254740991,
    description:
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  }),
  y: t.Integer({
    maximum: 9007199254740991,
    description:
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  }),
})

export const StocksV2NBBOSchema = t.Intersect([
  t.Object({
    T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    f: t.Integer({
      maximum: 9007199254740991,
      description:
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    }),
    q: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
    }),
    t: t.Integer({
      maximum: 9007199254740991,
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
    y: t.Integer({
      maximum: 9007199254740991,
      description:
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    }),
  }),
  t.Object({
    P: t.Number({ format: 'double', description: 'The ask price.' }),
    S: t.Integer({
      maximum: 9007199254740991,
      description:
        'The ask size. This represents the number of shares sellers are offering at the given ask price.',
    }),
    X: t.Integer({
      maximum: 9007199254740991,
      description:
        'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
      description:
        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
    }),
    i: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The indicator code.\n' }), {
      description:
        'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
    }),
    p: t.Number({ format: 'double', description: 'The bid price.' }),
    s: t.Integer({
      maximum: 9007199254740991,
      description:
        'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
    }),
    x: t.Integer({
      maximum: 9007199254740991,
      description:
        'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    z: t.Integer({
      maximum: 9007199254740991,
      description:
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
    }),
  }),
])

export const StocksV2NBBOsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Intersect([
        t.Object({
          T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
          f: t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          }),
          q: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
          }),
          t: t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
          y: t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
        }),
        t.Object({
          P: t.Number({ format: 'double', description: 'The ask price.' }),
          S: t.Integer({
            maximum: 9007199254740991,
            description:
              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
          }),
          X: t.Integer({
            maximum: 9007199254740991,
            description:
              'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          }),
          i: t.Array(
            t.Integer({ maximum: 9007199254740991, description: 'The indicator code.\n' }),
            {
              description:
                'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
            },
          ),
          p: t.Number({ format: 'double', description: 'The bid price.' }),
          s: t.Integer({
            maximum: 9007199254740991,
            description:
              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
          }),
          x: t.Integer({
            maximum: 9007199254740991,
            description:
              'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          z: t.Integer({
            maximum: 9007199254740991,
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
          }),
        }),
      ]),
    ),
  ),
})

export const StocksV2TradeSchema = t.Intersect([
  t.Object({
    T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    f: t.Integer({
      maximum: 9007199254740991,
      description:
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    }),
    q: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
    }),
    t: t.Integer({
      maximum: 9007199254740991,
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
    y: t.Integer({
      maximum: 9007199254740991,
      description:
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    }),
  }),
  t.Object({
    c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
      description:
        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
    }),
    e: t.Integer({ maximum: 9007199254740991, description: 'The trade correction indicator.\n' }),
    i: t.String({
      description:
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
    }),
    p: t.Number({
      format: 'double',
      description:
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
    }),
    r: t.Integer({
      maximum: 9007199254740991,
      description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
    }),
    s: t.Number({ format: 'double', description: 'The size of a trade (also known as volume).\n' }),
    x: t.Integer({
      maximum: 9007199254740991,
      description:
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    z: t.Integer({
      maximum: 9007199254740991,
      description:
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
    }),
  }),
])

export const StocksV2TradesSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Intersect([
        t.Object({
          T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
          f: t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          }),
          q: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
          }),
          t: t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
          y: t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
        }),
        t.Object({
          c: t.Array(t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }), {
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          }),
          e: t.Integer({
            maximum: 9007199254740991,
            description: 'The trade correction indicator.\n',
          }),
          i: t.String({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          }),
          p: t.Number({
            format: 'double',
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          }),
          r: t.Integer({
            maximum: 9007199254740991,
            description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
          }),
          s: t.Number({
            format: 'double',
            description: 'The size of a trade (also known as volume).\n',
          }),
          x: t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          z: t.Integer({
            maximum: 9007199254740991,
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
          }),
        }),
      ]),
    ),
  ),
})

export const SymbolPairSchema = t.String({
  description: 'The symbol pair that was evaluated from the request.',
})

export const TapeSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
})

export const TickerBaseSchema = t.Object({
  ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
})

export const TickerResultsSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        c: t.Number({
          format: 'double',
          description: 'The close price for the symbol in the given time period.',
        }),
        h: t.Number({
          format: 'double',
          description: 'The highest price for the symbol in the given time period.',
        }),
        l: t.Number({
          format: 'double',
          description: 'The lowest price for the symbol in the given time period.',
        }),
        n: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of transactions in the aggregate window.',
          }),
        ),
        o: t.Number({
          format: 'double',
          description: 'The open price for the symbol in the given time period.',
        }),
        t: t.Integer({
          maximum: 9007199254740991,
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        v: t.Number({
          format: 'double',
          description: 'The trading volume of the symbol in the given time period.',
        }),
        vw: t.Optional(
          t.Number({ format: 'double', description: 'The volume weighted average price.' }),
        ),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
  ),
})

export const TickerSymbolSchema = t.String({
  description: 'The exchange symbol that this item is traded under.',
})

export const TimestampSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The Unix millisecond timestamp for the start of the aggregate window.',
})

export const TimestampExchangeSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
})

export const TimestampSIPSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
})

export const TimestampTRFSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
})

export const TodaysChangeSchema = t.Number({
  format: 'double',
  description: 'The value of the change from the previous day.',
})

export const TodaysChangePercSchema = t.Number({
  format: 'double',
  description: 'The percentage change since the previous day.',
})

export const TradeDetailsMapItemSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the trade detail item' })),
  type: t.Optional(t.String({ description: 'Actual type of the trade detail item' })),
})

export const TradeExchangeSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The exchange that this trade happened on.',
})

export const TradeIdSchema = t.String({
  description:
    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
})

export const UpdatedSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The last updated timestamp.',
})

export const V1LastBaseSchema = t.Object({
  request_id: t.String({ description: 'A request id assigned by the server.' }),
  status: t.String({ description: "The status of this request's response." }),
  symbol: t.String({ description: 'The exchange symbol that this item is traded under.' }),
})

export const V2AggsBaseSchema = t.Object({
  adjusted: t.Boolean({ description: 'Whether or not this response was adjusted for splits.' }),
  queryCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of aggregates (minute or day) used to generate the response.',
  }),
  request_id: t.String({ description: 'A request id assigned by the server.' }),
  resultsCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The total number of results for this request.',
  }),
  status: t.String({ description: "The status of this request's response." }),
})

export const V2LastBaseSchema = t.Object({
  request_id: t.String({ description: 'A request id assigned by the server.' }),
  status: t.String({ description: "The status of this request's response." }),
})

export const V2TicksBaseSchema = t.Object({
  db_latency: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Latency in milliseconds for the query results from the database.',
    }),
  ),
  results_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of results for this request.',
    }),
  ),
  success: t.Optional(
    t.Boolean({ description: 'Whether or not this query was executed successfully.' }),
  ),
  ticker: t.Optional(
    t.String({ description: 'The exchange symbol that this item is traded under.' }),
  ),
})

export const VolumeSchema = t.Number({
  format: 'double',
  description: 'The trading volume of the symbol in the given time period.',
})

export const VolumeWeightSchema = t.Number({
  format: 'double',
  description: 'The volume weighted average price.',
})
