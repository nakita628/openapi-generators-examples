import * as v from 'valibot'

export const AdjustedSchema = v.pipe(
  v.boolean(),
  v.description('Whether or not this response was adjusted for splits.'),
)

export type Adjusted = v.InferOutput<typeof AdjustedSchema>

export const AskExchangeIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  ),
)

export type AskExchangeId = v.InferOutput<typeof AskExchangeIdSchema>

export const AskPriceSchema = v.pipe(v.number(), v.description('The ask price.'))

export type AskPrice = v.InferOutput<typeof AskPriceSchema>

export const AskSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
  ),
)

export type AskSize = v.InferOutput<typeof AskSizeSchema>

export const BidExchangeIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  ),
)

export type BidExchangeId = v.InferOutput<typeof BidExchangeIdSchema>

export const BidPriceSchema = v.pipe(v.number(), v.description('The bid price.'))

export type BidPrice = v.InferOutput<typeof BidPriceSchema>

export const BidSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
  ),
)

export type BidSize = v.InferOutput<typeof BidSizeSchema>

export const CloseSchema = v.pipe(
  v.number(),
  v.description('The close price for the symbol in the given time period.'),
)

export type Close = v.InferOutput<typeof CloseSchema>

export const CloseIndicesSchema = v.pipe(
  v.number(),
  v.description('The close value for the symbol in the given time period.'),
)

export type CloseIndices = v.InferOutput<typeof CloseIndicesSchema>

export const CompanySchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the security is actively listed.  If false, this means the company is no longer listed and cannot be traded.',
      ),
    ),
    bloomberg: v.pipe(v.string(), v.description('The Bloomberg guid for the symbol.')),
    ceo: v.pipe(v.string(), v.description("The name of the company's current CEO.")),
    cik: v.pipe(v.string(), v.description('The official CIK guid used for SEC database/filings.')),
    country: v.pipe(v.string(), v.description('The country in which the company is registered.')),
    description: v.pipe(
      v.string(),
      v.description('A description of the company and what they do/offer.'),
    ),
    employees: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The approximate number of employees for the company.'),
    ),
    exchange: v.pipe(v.string(), v.description("The symbol's primary exchange.")),
    exchangeSymbol: v.pipe(
      v.string(),
      v.description("The exchange code (id) of the symbol's primary exchange."),
    ),
    figi: v.pipe(
      v.string(),
      v.description(
        'The OpenFigi project guid for the symbol. (<a rel="nofollow" target="_blank" href="https://openfigi.com/">https://openfigi.com/</a>)',
      ),
    ),
    hq_address: v.pipe(
      v.string(),
      v.description("The street address for the company's headquarters."),
    ),
    hq_country: v.pipe(
      v.string(),
      v.description("The country in which the company's headquarters is located."),
    ),
    hq_state: v.pipe(
      v.string(),
      v.description("The state in which the company's headquarters is located."),
    ),
    industry: v.pipe(v.string(), v.description('The industry in which the company operates.')),
    lei: v.pipe(
      v.string(),
      v.description(
        'The Legal Entity Identifier (LEI) guid for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Legal_Entity_Identifier">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
      ),
    ),
    listdate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date that the symbol was listed on the exchange.'),
    ),
    logo: v.pipe(v.string(), v.description("The URL of the entity's logo.")),
    marketcap: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current market cap for the company.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the company/entity.')),
    phone: v.pipe(
      v.string(),
      v.description(
        'The phone number for the company. This is usually a corporate contact number.',
      ),
    ),
    sector: v.pipe(
      v.string(),
      v.description('The sector of the indsutry in which the symbol operates.'),
    ),
    sic: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Standard Industrial Classification (SIC) id for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Standard_Industrial_Classification">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
      ),
    ),
    similar: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
      ),
      v.description('A list of ticker symbols for similar companies.'),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('The exchange symbol that this item is traded under.'),
    ),
    tags: v.array(v.pipe(v.string(), v.description('A list of words related to the company.'))),
    type: v.pipe(
      v.string(),
      v.description(
        'The type or class of the security.  (<a alt="Full List of Ticker Types" href="https://massive.com/docs/rest/stocks/tickers/ticker-types">Full List of Ticker Types</a>)',
      ),
    ),
    updated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The last time this company record was updated.'),
    ),
    url: v.pipe(v.string(), v.description("The URL of the company's website")),
  }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const ConditionTypeMapSchema = v.partial(
  v.object({
    condition: v.pipe(
      v.string(),
      v.description(
        'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
      ),
    ),
  }),
)

export type ConditionTypeMap = v.InferOutput<typeof ConditionTypeMapSchema>

export const ConditionsSchema = v.pipe(
  v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
  v.description(
    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
  ),
)

export type Conditions = v.InferOutput<typeof ConditionsSchema>

export const ConditionsCryptoSchema = v.pipe(
  v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
  v.description(
    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  ),
)

export type ConditionsCrypto = v.InferOutput<typeof ConditionsCryptoSchema>

export const CountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The total number of results for this request.'),
)

export type Count = v.InferOutput<typeof CountSchema>

export const CryptoExchangeSchema = v.array(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
    ),
    market: v.pipe(
      v.string(),
      v.description('Market data type this exchange contains ( crypto only currently )'),
    ),
    name: v.pipe(v.string(), v.description('Name of the exchange')),
    type: v.pipe(v.string(), v.description('Type of exchange feed')),
    url: v.pipe(v.string(), v.description('URL of this exchange')),
  }),
)

export type CryptoExchange = v.InferOutput<typeof CryptoExchangeSchema>

export const CryptoGroupedResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the end of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type CryptoGroupedResults = v.InferOutput<typeof CryptoGroupedResultsSchema>

export const CryptoHistoricTradesSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date that was evaluated from the request.'),
  ),
  map: v.pipe(v.object({}), v.description('A map for shortened result keys.')),
  msLatency: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The milliseconds of latency for the query results.'),
  ),
  symbol: v.pipe(v.string(), v.description('The symbol pair that was evaluated from the request.')),
  ticks: v.array(
    v.object({
      c: v.pipe(
        v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
        v.description(
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        ),
      ),
      i: v.pipe(
        v.string(),
        v.description(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        ),
      ),
      p: v.pipe(
        v.number(),
        v.description(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        ),
      ),
      s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
      t: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
      ),
      x: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        ),
      ),
    }),
  ),
})

export type CryptoHistoricTrades = v.InferOutput<typeof CryptoHistoricTradesSchema>

export const CryptoLastTradeSchema = v.object({
  last: v.optional(
    v.object({
      conditions: v.pipe(
        v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
        v.description(
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        ),
      ),
      exchange: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        ),
      ),
      price: v.pipe(
        v.number(),
        v.description(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        ),
      ),
      size: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
      timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
      ),
    }),
  ),
  symbol: v.pipe(v.string(), v.description('The symbol pair that was evaluated from the request.')),
})

export type CryptoLastTrade = v.InferOutput<typeof CryptoLastTradeSchema>

export const CryptoOpenCloseSchema = v.object({
  close: v.pipe(
    v.number(),
    v.description('The close price for the symbol in the given time period.'),
  ),
  closingTrades: v.pipe(
    v.array(
      v.object({
        c: v.pipe(
          v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
          v.description(
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          ),
        ),
        i: v.pipe(
          v.string(),
          v.description(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          ),
        ),
        p: v.pipe(
          v.number(),
          v.description(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          ),
        ),
        s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
        t: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
        ),
        x: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
          ),
        ),
      }),
    ),
    v.description('An array of results containing the requested data.'),
  ),
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date requested.'),
  ),
  isUTC: v.pipe(v.boolean(), v.description('Whether or not the timestamps are in UTC timezone.')),
  open: v.pipe(
    v.number(),
    v.description('The open price for the symbol in the given time period.'),
  ),
  openTrades: v.pipe(
    v.array(
      v.object({
        c: v.pipe(
          v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
          v.description(
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          ),
        ),
        i: v.pipe(
          v.string(),
          v.description(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          ),
        ),
        p: v.pipe(
          v.number(),
          v.description(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          ),
        ),
        s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
        t: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
        ),
        x: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
          ),
        ),
      }),
    ),
    v.description('An array of results containing the requested data.'),
  ),
  symbol: v.pipe(v.string(), v.description('The symbol pair that was evaluated from the request.')),
})

export type CryptoOpenClose = v.InferOutput<typeof CryptoOpenCloseSchema>

export const CryptoSnapshotMinuteSchema = v.object({
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  n: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of transactions in the aggregate window.'),
  ),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  t: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
  ),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
})

export type CryptoSnapshotMinute = v.InferOutput<typeof CryptoSnapshotMinuteSchema>

export const CryptoSnapshotTickerSchema = v.partial(
  v.object({
    ticker: v.pipe(
      v.object({
        day: v.pipe(
          v.object({
            c: v.pipe(
              v.number(),
              v.description('The close price for the symbol in the given time period.'),
            ),
            h: v.pipe(
              v.number(),
              v.description('The highest price for the symbol in the given time period.'),
            ),
            l: v.pipe(
              v.number(),
              v.description('The lowest price for the symbol in the given time period.'),
            ),
            o: v.pipe(
              v.number(),
              v.description('The open price for the symbol in the given time period.'),
            ),
            v: v.pipe(
              v.number(),
              v.description('The trading volume of the symbol in the given time period.'),
            ),
            vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
          }),
          v.description('The most recent daily bar for this ticker.'),
        ),
        fmv: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
          ),
        ),
        lastTrade: v.pipe(
          v.object({
            c: v.pipe(
              v.array(
                v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
              ),
              v.description(
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              ),
            ),
            i: v.pipe(
              v.string(),
              v.description(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
            ),
            p: v.pipe(
              v.number(),
              v.description(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
            ),
            s: v.pipe(v.number(), v.description('The size (volume) of the trade.')),
            t: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
            ),
            x: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              ),
            ),
          }),
          v.description('The most recent trade for this ticker.'),
        ),
        min: v.pipe(
          v.object({
            c: v.pipe(
              v.number(),
              v.description('The close price for the symbol in the given time period.'),
            ),
            h: v.pipe(
              v.number(),
              v.description('The highest price for the symbol in the given time period.'),
            ),
            l: v.pipe(
              v.number(),
              v.description('The lowest price for the symbol in the given time period.'),
            ),
            n: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
            o: v.pipe(
              v.number(),
              v.description('The open price for the symbol in the given time period.'),
            ),
            t: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
            ),
            v: v.pipe(
              v.number(),
              v.description('The trading volume of the symbol in the given time period.'),
            ),
            vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
          }),
          v.description('The most recent minute bar for this ticker.'),
        ),
        prevDay: v.pipe(
          v.object({
            c: v.pipe(
              v.number(),
              v.description('The close price for the symbol in the given time period.'),
            ),
            h: v.pipe(
              v.number(),
              v.description('The highest price for the symbol in the given time period.'),
            ),
            l: v.pipe(
              v.number(),
              v.description('The lowest price for the symbol in the given time period.'),
            ),
            o: v.pipe(
              v.number(),
              v.description('The open price for the symbol in the given time period.'),
            ),
            v: v.pipe(
              v.number(),
              v.description('The trading volume of the symbol in the given time period.'),
            ),
            vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
          }),
          v.description("The previous day's bar for this ticker."),
        ),
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
        todaysChange: v.pipe(
          v.number(),
          v.description('The value of the change from the previous day.'),
        ),
        todaysChangePerc: v.pipe(
          v.number(),
          v.description('The percentage change since the previous day.'),
        ),
        updated: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The last updated timestamp.'),
        ),
      }),
      v.description('Contains the requested snapshot data for the specified ticker.'),
    ),
  }),
)

export type CryptoSnapshotTicker = v.InferOutput<typeof CryptoSnapshotTickerSchema>

export const CryptoSnapshotTickerFullBookSchema = v.partial(
  v.object({
    data: v.object({
      askCount: v.pipe(v.number(), v.description('The combined total number of asks in the book.')),
      asks: v.array(
        v.object({
          p: v.pipe(v.number(), v.description('The price of this book level.')),
          x: v.pipe(
            v.object({}),
            v.description(
              'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
            ),
          ),
        }),
      ),
      bidCount: v.pipe(v.number(), v.description('The combined total number of bids in the book.')),
      bids: v.array(
        v.object({
          p: v.pipe(v.number(), v.description('The price of this book level.')),
          x: v.pipe(
            v.object({}),
            v.description(
              'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
            ),
          ),
        }),
      ),
      spread: v.pipe(
        v.number(),
        v.description(
          'The difference between the best bid and the best ask price across exchanges.',
        ),
      ),
      ticker: v.pipe(
        v.string(),
        v.description('The exchange symbol that this item is traded under.'),
      ),
      updated: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The last updated timestamp.'),
      ),
    }),
  }),
)

export type CryptoSnapshotTickerFullBook = v.InferOutput<typeof CryptoSnapshotTickerFullBookSchema>

export const CryptoSnapshotTickersSchema = v.partial(
  v.object({
    tickers: v.pipe(
      v.array(
        v.object({
          day: v.pipe(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
              vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
            }),
            v.description('The most recent daily bar for this ticker.'),
          ),
          fmv: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
            ),
          ),
          lastTrade: v.pipe(
            v.object({
              c: v.pipe(
                v.array(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                ),
                v.description(
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                ),
              ),
              i: v.pipe(
                v.string(),
                v.description(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
              ),
              p: v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
              ),
              s: v.pipe(v.number(), v.description('The size (volume) of the trade.')),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                ),
              ),
              x: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              ),
            }),
            v.description('The most recent trade for this ticker.'),
          ),
          min: v.pipe(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              n: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of transactions in the aggregate window.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
              vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
            }),
            v.description('The most recent minute bar for this ticker.'),
          ),
          prevDay: v.pipe(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
              vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
            }),
            v.description("The previous day's bar for this ticker."),
          ),
          ticker: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          todaysChange: v.pipe(
            v.number(),
            v.description('The value of the change from the previous day.'),
          ),
          todaysChangePerc: v.pipe(
            v.number(),
            v.description('The percentage change since the previous day.'),
          ),
          updated: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The last updated timestamp.'),
          ),
        }),
      ),
      v.description('An array of snapshot data for the specified tickers.'),
    ),
  }),
)

export type CryptoSnapshotTickers = v.InferOutput<typeof CryptoSnapshotTickersSchema>

export const CryptoTickSchema = v.object({
  c: v.pipe(
    v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
    v.description(
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
    ),
  ),
  i: v.pipe(
    v.string(),
    v.description(
      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
    ),
  ),
  p: v.pipe(
    v.number(),
    v.description(
      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
    ),
  ),
  s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
  t: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
  ),
  x: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
    ),
  ),
})

export type CryptoTick = v.InferOutput<typeof CryptoTickSchema>

export const CryptoTradeExchangeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  ),
)

export type CryptoTradeExchange = v.InferOutput<typeof CryptoTradeExchangeSchema>

export const DateSchema = v.union([
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
])

export type Date = v.InferOutput<typeof DateSchema>

export const ExchangeSchema = v.array(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for the exchange internal to Massive.  This is not an industry code or ISO standard.',
        ),
      ),
      id: v.pipe(v.number(), v.description('The ID of the exchange.')),
      market: v.pipe(
        v.string(),
        v.description('The market data type that this exchange contains.'),
      ),
      mic: v.pipe(
        v.string(),
        v.description(
          'The Market Identification Code or MIC as defined in ISO 10383 (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Market_Identifier_Code">https://en.wikipedia.org/wiki/Market_Identifier_Code</a>).',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the exchange.')),
      tape: v.pipe(v.string(), v.description('The tape id of the exchange.')),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of exchange.\n- TRF = Trade Reporting Facility\n- exchange = Reporting exchange on the tape\n',
        ),
      ),
    }),
  ),
)

export type Exchange = v.InferOutput<typeof ExchangeSchema>

export const ExchangeIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  ),
)

export type ExchangeId = v.InferOutput<typeof ExchangeIdSchema>

export const FinancialSchema = v.object({
  cashChange: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7202000000] })),
  ),
  cashFlow: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [28293000000] })),
  ),
  costOfRevenue: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [54381000000] })),
  ),
  currentAssets: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [143810000000] })),
  ),
  currentCash: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27491000000] })),
  ),
  currentDebt: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [18478000000] })),
  ),
  grossProfit: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [33912000000] })),
  ),
  netIncome: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20065000000] })),
  ),
  operatingExpense: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7638000000] })),
  ),
  operatingGainsLosses: v.optional(v.number()),
  operatingIncome: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [26274000000] })),
  ),
  operatingRevenue: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [88293000000] })),
  ),
  reportDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Report Date'),
    v.metadata({ examples: ['2017-12-31T00:00:00.000Z'] }),
  ),
  reportDateStr: v.pipe(
    v.string(),
    v.description('Report date as non date format'),
    v.metadata({ examples: ['2017-12-31'] }),
  ),
  researchAndDevelopment: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3407000000] })),
  ),
  shareholderEquity: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [140199000000] })),
  ),
  symbol: v.pipe(v.string(), v.description('Stock Symbol'), v.metadata({ examples: ['AAPL'] })),
  totalAssets: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [406794000000] })),
  ),
  totalCash: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [77153000000] })),
  ),
  totalDebt: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [122400000000] })),
  ),
  totalLiabilities: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [266595000000] })),
  ),
  totalRevenue: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [88293000000] })),
  ),
})

export type Financial = v.InferOutput<typeof FinancialSchema>

export const FinancialsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      EBITDAMargin: v.optional(v.number()),
      accumulatedOtherComprehensiveIncome: v.optional(v.pipe(v.number(), v.integer())),
      accumulatedRetainedEarningsDeficit: v.optional(v.pipe(v.number(), v.integer())),
      assetTurnover: v.optional(v.pipe(v.number(), v.integer())),
      assets: v.optional(v.pipe(v.number(), v.integer())),
      assetsAverage: v.optional(v.pipe(v.number(), v.integer())),
      assetsCurrent: v.optional(v.pipe(v.number(), v.integer())),
      assetsNonCurrent: v.optional(v.pipe(v.number(), v.integer())),
      averageEquity: v.optional(v.pipe(v.number(), v.integer())),
      bookValuePerShare: v.optional(v.number()),
      calendarDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2019-03-31'] }),
        ),
      ),
      capitalExpenditure: v.optional(v.pipe(v.number(), v.integer())),
      cashAndEquivalents: v.optional(v.pipe(v.number(), v.integer())),
      cashAndEquivalentsUSD: v.optional(v.pipe(v.number(), v.integer())),
      consolidatedIncome: v.optional(v.pipe(v.number(), v.integer())),
      costOfRevenue: v.optional(v.pipe(v.number(), v.integer())),
      currentLiabilities: v.optional(v.pipe(v.number(), v.integer())),
      currentRatio: v.optional(v.number()),
      debt: v.optional(v.pipe(v.number(), v.integer())),
      debtCurrent: v.optional(v.pipe(v.number(), v.integer())),
      debtNonCurrent: v.optional(v.pipe(v.number(), v.integer())),
      debtToEquityRatio: v.optional(v.number()),
      debtUSD: v.optional(v.pipe(v.number(), v.integer())),
      deferredRevenue: v.optional(v.pipe(v.number(), v.integer())),
      deposits: v.optional(v.pipe(v.number(), v.integer())),
      depreciationAmortizationAndAccretion: v.optional(v.pipe(v.number(), v.integer())),
      dividendYield: v.optional(v.pipe(v.number(), v.integer())),
      dividendsPerBasicCommonShare: v.optional(v.pipe(v.number(), v.integer())),
      earningBeforeInterestTaxes: v.optional(v.pipe(v.number(), v.integer())),
      earningBeforeInterestTaxesUSD: v.optional(v.pipe(v.number(), v.integer())),
      earningsBeforeInterestTaxesDepreciationAmortization: v.optional(
        v.pipe(v.number(), v.integer()),
      ),
      earningsBeforeInterestTaxesDepreciationAmortizationUSD: v.optional(
        v.pipe(v.number(), v.integer()),
      ),
      earningsBeforeTax: v.optional(v.pipe(v.number(), v.integer())),
      earningsPerBasicShare: v.optional(v.number()),
      earningsPerBasicShareUSD: v.optional(v.number()),
      earningsPerDilutedShare: v.optional(v.number()),
      effectOfExchangeRateChangesOnCash: v.optional(v.pipe(v.number(), v.integer())),
      enterpriseValue: v.optional(v.pipe(v.number(), v.integer())),
      enterpriseValueOverEBIT: v.optional(v.pipe(v.number(), v.integer())),
      enterpriseValueOverEBITDA: v.optional(v.number()),
      foreignCurrencyUSDExchangeRate: v.optional(v.pipe(v.number(), v.integer())),
      freeCashFlow: v.optional(v.pipe(v.number(), v.integer())),
      freeCashFlowPerShare: v.optional(v.number()),
      goodwillAndIntangibleAssets: v.optional(v.pipe(v.number(), v.integer())),
      grossMargin: v.optional(v.number()),
      grossProfit: v.optional(v.pipe(v.number(), v.integer())),
      incomeTaxExpense: v.optional(v.pipe(v.number(), v.integer())),
      interestExpense: v.optional(v.pipe(v.number(), v.integer())),
      inventory: v.optional(v.pipe(v.number(), v.integer())),
      investedCapital: v.optional(v.pipe(v.number(), v.integer())),
      investedCapitalAverage: v.optional(v.pipe(v.number(), v.integer())),
      investments: v.optional(v.pipe(v.number(), v.integer())),
      investmentsCurrent: v.optional(v.pipe(v.number(), v.integer())),
      investmentsNonCurrent: v.optional(v.pipe(v.number(), v.integer())),
      issuanceDebtSecurities: v.optional(v.pipe(v.number(), v.integer())),
      issuanceEquityShares: v.optional(v.pipe(v.number(), v.integer())),
      liabilitiesNonCurrent: v.optional(v.pipe(v.number(), v.integer())),
      marketCapitalization: v.optional(v.pipe(v.number(), v.integer())),
      netCashFlow: v.optional(v.pipe(v.number(), v.integer())),
      netCashFlowBusinessAcquisitionsDisposals: v.optional(v.pipe(v.number(), v.integer())),
      netCashFlowFromFinancing: v.optional(v.pipe(v.number(), v.integer())),
      netCashFlowFromInvesting: v.optional(v.pipe(v.number(), v.integer())),
      netCashFlowFromOperations: v.optional(v.pipe(v.number(), v.integer())),
      netCashFlowInvestmentAcquisitionsDisposals: v.optional(v.pipe(v.number(), v.integer())),
      netIncome: v.optional(v.pipe(v.number(), v.integer())),
      netIncomeCommonStock: v.optional(v.pipe(v.number(), v.integer())),
      netIncomeCommonStockUSD: v.optional(v.pipe(v.number(), v.integer())),
      netIncomeToNonControllingInterests: v.optional(v.pipe(v.number(), v.integer())),
      netLossIncomeFromDiscontinuedOperations: v.optional(v.pipe(v.number(), v.integer())),
      operatingExpenses: v.optional(v.pipe(v.number(), v.integer())),
      operatingIncome: v.optional(v.pipe(v.number(), v.integer())),
      paymentDividendsOtherCashDistributions: v.optional(v.pipe(v.number(), v.integer())),
      payoutRatio: v.optional(v.pipe(v.number(), v.integer())),
      period: v.optional(
        v.pipe(
          v.picklist(['Q', 'T', 'QA', 'TA', 'Y', 'YA']),
          v.description('Reporting period.'),
          v.metadata({ examples: ['Q'] }),
        ),
      ),
      preferredDividendsIncomeStatementImpact: v.optional(v.pipe(v.number(), v.integer())),
      priceEarnings: v.optional(v.number()),
      priceSales: v.optional(v.number()),
      priceToBookValue: v.optional(v.number()),
      priceToEarningsRatio: v.optional(v.number()),
      priceToSalesRatio: v.optional(v.number()),
      profitMargin: v.optional(v.number()),
      propertyPlantEquipmentNet: v.optional(v.pipe(v.number(), v.integer())),
      reportPeriod: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2019-03-31'] }),
        ),
      ),
      researchAndDevelopmentExpense: v.optional(v.pipe(v.number(), v.integer())),
      returnOnAverageAssets: v.optional(v.pipe(v.number(), v.integer())),
      returnOnAverageEquity: v.optional(v.pipe(v.number(), v.integer())),
      returnOnInvestedCapital: v.optional(v.pipe(v.number(), v.integer())),
      returnOnSales: v.optional(v.number()),
      revenues: v.optional(v.pipe(v.number(), v.integer())),
      revenuesUSD: v.optional(v.pipe(v.number(), v.integer())),
      salesPerShare: v.optional(v.number()),
      sellingGeneralAndAdministrativeExpense: v.optional(v.pipe(v.number(), v.integer())),
      shareBasedCompensation: v.optional(v.pipe(v.number(), v.integer())),
      shareFactor: v.optional(v.pipe(v.number(), v.integer())),
      sharePriceAdjustedClose: v.optional(v.number()),
      shareholdersEquity: v.optional(v.pipe(v.number(), v.integer())),
      shareholdersEquityUSD: v.optional(v.pipe(v.number(), v.integer())),
      shares: v.optional(v.pipe(v.number(), v.integer())),
      tangibleAssetValue: v.optional(v.pipe(v.number(), v.integer())),
      tangibleAssetsBookValuePerShare: v.optional(v.number()),
      taxAssets: v.optional(v.pipe(v.number(), v.integer())),
      taxLiabilities: v.optional(v.pipe(v.number(), v.integer())),
      ticker: v.pipe(
        v.string(),
        v.description('The exchange symbol that this item is traded under.'),
      ),
      totalLiabilities: v.optional(v.pipe(v.number(), v.integer())),
      tradeAndNonTradePayables: v.optional(v.pipe(v.number(), v.integer())),
      tradeAndNonTradeReceivables: v.optional(v.pipe(v.number(), v.integer())),
      updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['1999-03-28'] }),
        ),
      ),
      weightedAverageShares: v.optional(v.pipe(v.number(), v.integer())),
      weightedAverageSharesDiluted: v.optional(v.pipe(v.number(), v.integer())),
      workingCapital: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.check((input) =>
      ['exDate', 'paymentDate', 'ratio', 'tofactor', 'forfactor'].every((key) => key in input),
    ),
  ),
  v.description('Financials'),
)

export type Financials = v.InferOutput<typeof FinancialsSchema>

export const FmvSchema = v.pipe(
  v.number(),
  v.description(
    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
  ),
)

export type Fmv = v.InferOutput<typeof FmvSchema>

export const ForexConversionSchema = v.object({
  converted: v.pipe(v.number(), v.description('The result of the conversion.')),
  from: v.pipe(v.string(), v.description('The "from" currency symbol.')),
  initialAmount: v.pipe(v.number(), v.description('The amount to convert.')),
  last: v.optional(
    v.object({
      ask: v.pipe(v.number(), v.description('The ask price.')),
      bid: v.pipe(v.number(), v.description('The bid price.')),
      exchange: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
      ),
      timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
      ),
    }),
  ),
  to: v.pipe(v.string(), v.description('The "to" currency symbol.')),
})

export type ForexConversion = v.InferOutput<typeof ForexConversionSchema>

export const ForexExchangeIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  ),
)

export type ForexExchangeId = v.InferOutput<typeof ForexExchangeIdSchema>

export const ForexGroupedResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the end of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type ForexGroupedResults = v.InferOutput<typeof ForexGroupedResultsSchema>

export const ForexHistoricTradesSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date that was evaluated from the request.'),
  ),
  map: v.pipe(v.object({}), v.description('A map for shortened result keys.')),
  msLatency: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The milliseconds of latency for the query results.'),
  ),
  pair: v.pipe(v.string(), v.description('The currency pair that was evaluated from the request.')),
  ticks: v.array(
    v.object({
      a: v.pipe(v.number(), v.description('The ask price.')),
      b: v.pipe(v.number(), v.description('The bid price.')),
      t: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
      ),
      x: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
      ),
    }),
  ),
})

export type ForexHistoricTrades = v.InferOutput<typeof ForexHistoricTradesSchema>

export const ForexPairLastQuoteSchema = v.object({
  last: v.optional(
    v.object({
      ask: v.pipe(v.number(), v.description('The ask price.')),
      bid: v.pipe(v.number(), v.description('The bid price.')),
      exchange: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
      ),
      timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
      ),
    }),
  ),
  symbol: v.pipe(v.string(), v.description('The symbol pair that was evaluated from the request.')),
})

export type ForexPairLastQuote = v.InferOutput<typeof ForexPairLastQuoteSchema>

export const ForexPreviousCloseSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type ForexPreviousClose = v.InferOutput<typeof ForexPreviousCloseSchema>

export const ForexSnapshotLastQuoteSchema = v.object({
  a: v.pipe(v.number(), v.description('The ask price.')),
  b: v.pipe(v.number(), v.description('The bid price.')),
  t: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The millisecond accuracy timestamp of the quote.'),
  ),
  x: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The exchange ID on which this quote happened.'),
  ),
})

export type ForexSnapshotLastQuote = v.InferOutput<typeof ForexSnapshotLastQuoteSchema>

export const ForexSnapshotPrevDaySchema = v.object({
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
})

export type ForexSnapshotPrevDay = v.InferOutput<typeof ForexSnapshotPrevDaySchema>

export const ForexSnapshotTickerSchema = v.partial(
  v.object({
    ticker: v.pipe(
      v.object({
        day: v.pipe(
          v.object({
            c: v.pipe(
              v.number(),
              v.description('The close price for the symbol in the given time period.'),
            ),
            h: v.pipe(
              v.number(),
              v.description('The highest price for the symbol in the given time period.'),
            ),
            l: v.pipe(
              v.number(),
              v.description('The lowest price for the symbol in the given time period.'),
            ),
            o: v.pipe(
              v.number(),
              v.description('The open price for the symbol in the given time period.'),
            ),
            v: v.pipe(
              v.number(),
              v.description('The trading volume of the symbol in the given time period.'),
            ),
          }),
          v.description(
            'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
          ),
        ),
        fmv: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
          ),
        ),
        lastQuote: v.pipe(
          v.object({
            a: v.pipe(v.number(), v.description('The ask price.')),
            b: v.pipe(v.number(), v.description('The bid price.')),
            t: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The millisecond accuracy timestamp of the quote.'),
            ),
            x: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The exchange ID on which this quote happened.'),
            ),
          }),
          v.description('The most recent quote for this ticker.'),
        ),
        min: v.pipe(
          v.partial(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              n: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of transactions in the aggregate window.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
            }),
          ),
          v.description('The most recent minute bar for this ticker.'),
        ),
        prevDay: v.pipe(
          v.object({
            c: v.pipe(
              v.number(),
              v.description('The close price for the symbol in the given time period.'),
            ),
            h: v.pipe(
              v.number(),
              v.description('The highest price for the symbol in the given time period.'),
            ),
            l: v.pipe(
              v.number(),
              v.description('The lowest price for the symbol in the given time period.'),
            ),
            o: v.pipe(
              v.number(),
              v.description('The open price for the symbol in the given time period.'),
            ),
            v: v.pipe(
              v.number(),
              v.description('The trading volume of the symbol in the given time period.'),
            ),
            vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
          }),
          v.description(
            "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
          ),
        ),
        ticker: v.pipe(
          v.string(),
          v.description('The exchange symbol that this item is traded under.'),
        ),
        todaysChange: v.pipe(
          v.number(),
          v.description('The value of the change from the previous day.'),
        ),
        todaysChangePerc: v.pipe(
          v.number(),
          v.description('The percentage change since the previous day.'),
        ),
        updated: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The last updated timestamp.'),
        ),
      }),
      v.description('Contains the requested snapshot data for the specified ticker.'),
    ),
  }),
)

export type ForexSnapshotTicker = v.InferOutput<typeof ForexSnapshotTickerSchema>

export const ForexSnapshotTickersSchema = v.partial(
  v.object({
    tickers: v.pipe(
      v.array(
        v.object({
          day: v.pipe(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
            }),
            v.description(
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            ),
          ),
          fmv: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
            ),
          ),
          lastQuote: v.pipe(
            v.object({
              a: v.pipe(v.number(), v.description('The ask price.')),
              b: v.pipe(v.number(), v.description('The bid price.')),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The millisecond accuracy timestamp of the quote.'),
              ),
              x: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The exchange ID on which this quote happened.'),
              ),
            }),
            v.description('The most recent quote for this ticker.'),
          ),
          min: v.pipe(
            v.partial(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of transactions in the aggregate window.'),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
              }),
            ),
            v.description('The most recent minute bar for this ticker.'),
          ),
          prevDay: v.pipe(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
              vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
            }),
            v.description(
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            ),
          ),
          ticker: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          todaysChange: v.pipe(
            v.number(),
            v.description('The value of the change from the previous day.'),
          ),
          todaysChangePerc: v.pipe(
            v.number(),
            v.description('The percentage change since the previous day.'),
          ),
          updated: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The last updated timestamp.'),
          ),
        }),
      ),
      v.description('An array of snapshot data for the specified tickers.'),
    ),
  }),
)

export type ForexSnapshotTickers = v.InferOutput<typeof ForexSnapshotTickersSchema>

export const ForexTickerResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type ForexTickerResults = v.InferOutput<typeof ForexTickerResultsSchema>

export const HighSchema = v.pipe(
  v.number(),
  v.description('The highest price for the symbol in the given time period.'),
)

export type High = v.InferOutput<typeof HighSchema>

export const HighIndicesSchema = v.pipe(
  v.number(),
  v.description('The highest value for the symbol in the given time period.'),
)

export type HighIndices = v.InferOutput<typeof HighIndicesSchema>

export const IndexAggsBaseSchema = v.object({
  queryCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of aggregates (minute or day) used to generate the response.'),
  ),
  request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
  resultsCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of results for this request.'),
  ),
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
})

export type IndexAggsBase = v.InferOutput<typeof IndexAggsBaseSchema>

export const IndicatorsSchema = v.pipe(
  v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The indicator code.\n'))),
  v.description(
    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
  ),
)

export type Indicators = v.InferOutput<typeof IndicatorsSchema>

export const IndicesGroupedResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          c: v.pipe(
            v.number(),
            v.description('The close value for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest value for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest value for the symbol in the given time period.'),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open value for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type IndicesGroupedResults = v.InferOutput<typeof IndicesGroupedResultsSchema>

export const IndicesOpenCloseSchema = v.object({
  afterHours: v.optional(
    v.pipe(
      v.number(),
      v.description('The close value of the ticker symbol in after hours trading.'),
    ),
  ),
  close: v.pipe(
    v.number(),
    v.description('The close value for the symbol in the given time period.'),
  ),
  from: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The requested date.'),
  ),
  high: v.pipe(
    v.number(),
    v.description('The highest value for the symbol in the given time period.'),
  ),
  low: v.pipe(
    v.number(),
    v.description('The lowest value for the symbol in the given time period.'),
  ),
  open: v.pipe(
    v.number(),
    v.description('The open value for the symbol in the given time period.'),
  ),
  preMarket: v.optional(
    v.pipe(v.number(), v.description('The open value of the ticker symbol in pre-market trading.')),
  ),
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
  symbol: v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
})

export type IndicesOpenClose = v.InferOutput<typeof IndicesOpenCloseSchema>

export const IndicesPreviousCloseResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.pipe(
            v.number(),
            v.description('The close value for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest value for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest value for the symbol in the given time period.'),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open value for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type IndicesPreviousCloseResults = v.InferOutput<typeof IndicesPreviousCloseResultsSchema>

export const IndicesTickerResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          c: v.pipe(
            v.number(),
            v.description('The close value for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest value for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest value for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open value for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type IndicesTickerResults = v.InferOutput<typeof IndicesTickerResultsSchema>

export const LocalesSchema = v.partial(
  v.object({
    results: v.array(
      v.partial(
        v.object({
          locale: v.pipe(v.string(), v.description('An abbreviated country name.')),
          name: v.pipe(v.string(), v.description('The name of the country.')),
        }),
      ),
    ),
  }),
)

export type Locales = v.InferOutput<typeof LocalesSchema>

export const LowSchema = v.pipe(
  v.number(),
  v.description('The lowest price for the symbol in the given time period.'),
)

export type Low = v.InferOutput<typeof LowSchema>

export const LowIndicesSchema = v.pipe(
  v.number(),
  v.description('The lowest value for the symbol in the given time period.'),
)

export type LowIndices = v.InferOutput<typeof LowIndicesSchema>

export const MapSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The descriptive name of this results key')),
            type: v.pipe(
              v.picklist(['string', 'int', 'int64', 'float64']),
              v.description('The data type of this results key'),
            ),
          }),
        ),
        v.description('A dynamic key from the results set'),
      ),
    }),
  ),
  v.description(
    'A mapping of the keys returned in the results to their descriptive name and data types.',
  ),
)

export type Map = v.InferOutput<typeof MapSchema>

export const MarketHolidaySchema = v.pipe(
  v.array(
    v.object({
      close: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("The market close time on the holiday (if it's not closed)."),
        ),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the holiday.'),
      ),
      exchange: v.pipe(v.string(), v.description('Which market the record is for.')),
      name: v.pipe(v.string(), v.description('The name of the holiday.')),
      open: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("The market open time on the holiday (if it's not closed)."),
        ),
      ),
      status: v.pipe(v.string(), v.description('The status of the market on the holiday.')),
    }),
  ),
  v.description('An array of upcoming market holidays and their corresponding dates.'),
)

export type MarketHoliday = v.InferOutput<typeof MarketHolidaySchema>

export const MarketStatusSchema = v.partial(
  v.object({
    afterHours: v.pipe(
      v.boolean(),
      v.description('Whether or not the market is in post-market hours.'),
    ),
    currencies: v.partial(
      v.object({
        crypto: v.pipe(v.string(), v.description('The status of the crypto market.')),
        fx: v.pipe(v.string(), v.description('The status of the forex market.')),
      }),
    ),
    earlyHours: v.pipe(
      v.boolean(),
      v.description('Whether or not the market is in pre-market hours.'),
    ),
    exchanges: v.partial(
      v.object({
        nasdaq: v.pipe(v.string(), v.description('The status of the Nasdaq market.')),
        nyse: v.pipe(v.string(), v.description('The status of the NYSE market.')),
        otc: v.pipe(v.string(), v.description('The status of the OTC market.')),
      }),
    ),
    market: v.pipe(v.string(), v.description('The status of the market as a whole.')),
    serverTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The current time of the server.'),
    ),
  }),
)

export type MarketStatus = v.InferOutput<typeof MarketStatusSchema>

export const MarketsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.partial(
          v.object({
            desc: v.pipe(v.string(), v.description('A description of the market.')),
            market: v.pipe(v.string(), v.description('The name of the market.')),
          }),
        ),
      ),
      v.description('A list of supported markets.'),
    ),
  }),
)

export type Markets = v.InferOutput<typeof MarketsSchema>

export const MsLatencySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The milliseconds of latency for the query results.'),
)

export type MsLatency = v.InferOutput<typeof MsLatencySchema>

export const NewsSchema = v.array(
  v.partial(
    v.object({
      image: v.pipe(
        v.string(),
        v.description('A URL of the image for the news article, if found.'),
      ),
      keywords: v.pipe(
        v.array(v.pipe(v.string(), v.description('Common keywords of the news article.'))),
        v.description('A list of common keywords related to the news article.'),
      ),
      source: v.pipe(v.string(), v.description('The publication source of the article.')),
      summary: v.pipe(v.string(), v.description('A summary of the news article.')),
      symbols: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
        ),
        v.description('A list of ticker symbols relating to the article.'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of the news article.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the news article.')),
      url: v.pipe(
        v.string(),
        v.description('A direct link to the news article from its source publication.'),
      ),
    }),
  ),
)

export type News = v.InferOutput<typeof NewsSchema>

export const NumberOfItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The number of transactions in the aggregate window.'),
)

export type NumberOfItems = v.InferOutput<typeof NumberOfItemsSchema>

export const OTCSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  ),
)

export type OTC = v.InferOutput<typeof OTCSchema>

export const OpenSchema = v.pipe(
  v.number(),
  v.description('The open price for the symbol in the given time period.'),
)

export type Open = v.InferOutput<typeof OpenSchema>

export const OpenIndicesSchema = v.pipe(
  v.number(),
  v.description('The open value for the symbol in the given time period.'),
)

export type OpenIndices = v.InferOutput<typeof OpenIndicesSchema>

export const PaginationHooksBaseSchema = v.partial(
  v.object({
    next_url: v.pipe(
      v.string(),
      v.description('If present, this value can be used to fetch the next page of data.'),
    ),
  }),
)

export type PaginationHooksBase = v.InferOutput<typeof PaginationHooksBaseSchema>

export const PreviousCloseResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type PreviousCloseResults = v.InferOutput<typeof PreviousCloseResultsSchema>

export const PriceSchema = v.pipe(
  v.number(),
  v.description(
    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
  ),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const QueryCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The number of aggregates (minute or day) used to generate the response.'),
)

export type QueryCount = v.InferOutput<typeof QueryCountSchema>

export const RatingSectionSchema = v.object({
  current: v.pipe(
    v.number(),
    v.description('Analyst Rating at current month'),
    v.metadata({ examples: [0] }),
  ),
  month1: v.pipe(
    v.number(),
    v.description('Analyst Ratings at 1 month in the future'),
    v.metadata({ examples: [1] }),
  ),
  month2: v.pipe(
    v.number(),
    v.description('Analyst Ratings at 2 month in the future'),
    v.metadata({ examples: [3] }),
  ),
  month3: v.pipe(
    v.number(),
    v.description('Analyst Ratings at 3 month in the future'),
    v.metadata({ examples: [4] }),
  ),
  month4: v.optional(
    v.pipe(
      v.number(),
      v.description('Analyst Ratings at 4 month in the future'),
      v.metadata({ examples: [3] }),
    ),
  ),
  month5: v.optional(
    v.pipe(
      v.number(),
      v.description('Analyst Ratings at 5 month in the future'),
      v.metadata({ examples: [2] }),
    ),
  ),
})

export type RatingSection = v.InferOutput<typeof RatingSectionSchema>

export const RequestIDSchema = v.pipe(
  v.string(),
  v.description('A request id assigned by the server.'),
)

export type RequestID = v.InferOutput<typeof RequestIDSchema>

export const RequestIdBaseSchema = v.object({
  request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
})

export type RequestIdBase = v.InferOutput<typeof RequestIdBaseSchema>

export const SequenceNumberSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description(
    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
  ),
)

export type SequenceNumber = v.InferOutput<typeof SequenceNumberSchema>

export const SizeSchema = v.pipe(
  v.number(),
  v.description('The size of a trade (also known as volume).\n'),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const SnapshotMinOHLCVSchema = v.partial(
  v.object({
    c: v.pipe(
      v.number(),
      v.description('The close price for the symbol in the given time period.'),
    ),
    h: v.pipe(
      v.number(),
      v.description('The highest price for the symbol in the given time period.'),
    ),
    l: v.pipe(
      v.number(),
      v.description('The lowest price for the symbol in the given time period.'),
    ),
    n: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of transactions in the aggregate window.'),
    ),
    o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
    t: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
    ),
    v: v.pipe(
      v.number(),
      v.description('The trading volume of the symbol in the given time period.'),
    ),
  }),
)

export type SnapshotMinOHLCV = v.InferOutput<typeof SnapshotMinOHLCVSchema>

export const SnapshotOHLCVSchema = v.object({
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
})

export type SnapshotOHLCV = v.InferOutput<typeof SnapshotOHLCVSchema>

export const SnapshotOHLCVVWSchema = v.object({
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
})

export type SnapshotOHLCVVW = v.InferOutput<typeof SnapshotOHLCVVWSchema>

export const SnapshotOHLCVVWOtcSchema = v.object({
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  dv: v.optional(
    v.pipe(
      v.string(),
      v.description('The volume including fractional shares, respresented as a string.'),
    ),
  ),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  otc: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
    ),
  ),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
})

export type SnapshotOHLCVVWOtc = v.InferOutput<typeof SnapshotOHLCVVWOtcSchema>

export const StandardBaseSchema = v.intersect([
  v.object({
    request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
  }),
  v.object({
    count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of results for this request.'),
      ),
    ),
    status: v.pipe(v.string(), v.description("The status of this request's response.")),
  }),
])

export type StandardBase = v.InferOutput<typeof StandardBaseSchema>

export const StatusSchema = v.pipe(
  v.string(),
  v.description("The status of this request's response."),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StatusBaseSchema = v.object({
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
})

export type StatusBase = v.InferOutput<typeof StatusBaseSchema>

export const StatusCountBaseSchema = v.object({
  count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of results for this request.'),
    ),
  ),
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
})

export type StatusCountBase = v.InferOutput<typeof StatusCountBaseSchema>

export const StockSymbolSchema = v.pipe(
  v.string(),
  v.description('The exchange symbol that this item is traded under.'),
)

export type StockSymbol = v.InferOutput<typeof StockSymbolSchema>

export const StocksGroupedResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          otc: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
            ),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the end of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type StocksGroupedResults = v.InferOutput<typeof StocksGroupedResultsSchema>

export const StocksOpenCloseSchema = v.object({
  afterHours: v.optional(
    v.pipe(
      v.number(),
      v.description('The close price of the ticker symbol in after hours trading.'),
    ),
  ),
  close: v.pipe(
    v.number(),
    v.description('The close price for the symbol in the given time period.'),
  ),
  from: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The requested date.'),
  ),
  high: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  low: v.pipe(
    v.number(),
    v.description('The lowest price for the symbol in the given time period.'),
  ),
  open: v.pipe(
    v.number(),
    v.description('The open price for the symbol in the given time period.'),
  ),
  otc: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
    ),
  ),
  preMarket: v.optional(
    v.pipe(v.number(), v.description('The open price of the ticker symbol in pre-market trading.')),
  ),
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
  symbol: v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
  volume: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
})

export type StocksOpenClose = v.InferOutput<typeof StocksOpenCloseSchema>

export const StocksSnapshotLastQuoteSchema = v.object({
  P: v.pipe(v.number(), v.description('The ask price.')),
  S: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ask size in lots.')),
  p: v.pipe(v.number(), v.description('The bid price.')),
  s: v.pipe(v.pipe(v.number(), v.integer()), v.description('The bid size in lots.')),
  t: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    ),
  ),
})

export type StocksSnapshotLastQuote = v.InferOutput<typeof StocksSnapshotLastQuoteSchema>

export const StocksSnapshotMinuteSchema = v.object({
  av: v.pipe(v.pipe(v.number(), v.integer()), v.description('The accumulated volume.')),
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  dav: v.pipe(
    v.string(),
    v.description('The accumulated volume including fractional shares, respresented as a string.'),
  ),
  dv: v.optional(
    v.pipe(
      v.string(),
      v.description('The volume including fractional shares, respresented as a string.'),
    ),
  ),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  n: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of transactions in the aggregate window.'),
  ),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  t: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
  ),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
})

export type StocksSnapshotMinute = v.InferOutput<typeof StocksSnapshotMinuteSchema>

export const StocksSnapshotMinuteOTCSchema = v.object({
  av: v.pipe(v.pipe(v.number(), v.integer()), v.description('The accumulated volume.')),
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  dav: v.pipe(
    v.string(),
    v.description('The accumulated volume including fractional shares, respresented as a string.'),
  ),
  dv: v.optional(
    v.pipe(
      v.string(),
      v.description('The volume including fractional shares, respresented as a string.'),
    ),
  ),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  n: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of transactions in the aggregate window.'),
  ),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  otc: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
    ),
  ),
  t: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
  ),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
})

export type StocksSnapshotMinuteOTC = v.InferOutput<typeof StocksSnapshotMinuteOTCSchema>

export const StocksSnapshotPrevDaySchema = v.object({
  c: v.pipe(v.number(), v.description('The close price for the symbol in the given time period.')),
  h: v.pipe(
    v.number(),
    v.description('The highest price for the symbol in the given time period.'),
  ),
  l: v.pipe(v.number(), v.description('The lowest price for the symbol in the given time period.')),
  o: v.pipe(v.number(), v.description('The open price for the symbol in the given time period.')),
  otc: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
    ),
  ),
  v: v.pipe(
    v.number(),
    v.description('The trading volume of the symbol in the given time period.'),
  ),
  vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
})

export type StocksSnapshotPrevDay = v.InferOutput<typeof StocksSnapshotPrevDaySchema>

export const StocksSnapshotTickerSchema = v.partial(
  v.object({
    ticker: v.pipe(
      v.partial(
        v.object({
          day: v.pipe(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              dv: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The volume including fractional shares, respresented as a string.',
                  ),
                ),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              otc: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  ),
                ),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
              vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
            }),
            v.description('The most recent daily bar for this ticker.'),
          ),
          fmv: v.pipe(
            v.number(),
            v.description(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
          ),
          lastQuote: v.pipe(
            v.object({
              P: v.pipe(v.number(), v.description('The ask price.')),
              S: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ask size in lots.')),
              p: v.pipe(v.number(), v.description('The bid price.')),
              s: v.pipe(v.pipe(v.number(), v.integer()), v.description('The bid size in lots.')),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
              ),
            }),
            v.description(
              'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            ),
          ),
          lastTrade: v.pipe(
            v.object({
              c: v.pipe(
                v.array(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                ),
                v.description(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              ),
              ds: v.pipe(
                v.string(),
                v.description(
                  'The size of the trade including fractional shares, respresented as a string.',
                ),
              ),
              i: v.pipe(
                v.string(),
                v.description(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
              ),
              p: v.pipe(
                v.number(),
                v.description(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
              ),
              s: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The size (volume) of the trade.'),
              ),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
              ),
              x: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              ),
            }),
            v.description(
              'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            ),
          ),
          min: v.pipe(
            v.object({
              av: v.pipe(v.pipe(v.number(), v.integer()), v.description('The accumulated volume.')),
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              dav: v.pipe(
                v.string(),
                v.description(
                  'The accumulated volume including fractional shares, respresented as a string.',
                ),
              ),
              dv: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The volume including fractional shares, respresented as a string.',
                  ),
                ),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              n: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of transactions in the aggregate window.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              otc: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  ),
                ),
              ),
              t: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
              vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
            }),
            v.description('The most recent minute bar for this ticker.'),
          ),
          prevDay: v.pipe(
            v.object({
              c: v.pipe(
                v.number(),
                v.description('The close price for the symbol in the given time period.'),
              ),
              h: v.pipe(
                v.number(),
                v.description('The highest price for the symbol in the given time period.'),
              ),
              l: v.pipe(
                v.number(),
                v.description('The lowest price for the symbol in the given time period.'),
              ),
              o: v.pipe(
                v.number(),
                v.description('The open price for the symbol in the given time period.'),
              ),
              otc: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  ),
                ),
              ),
              v: v.pipe(
                v.number(),
                v.description('The trading volume of the symbol in the given time period.'),
              ),
              vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
            }),
            v.description("The previous day's bar for this ticker."),
          ),
          ticker: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          todaysChange: v.pipe(
            v.number(),
            v.description('The value of the change from the previous day.'),
          ),
          todaysChangePerc: v.pipe(
            v.number(),
            v.description('The percentage change since the previous day.'),
          ),
          updated: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The last updated timestamp.'),
          ),
        }),
      ),
      v.description('Contains the requested snapshot data for the specified ticker.'),
    ),
  }),
)

export type StocksSnapshotTicker = v.InferOutput<typeof StocksSnapshotTickerSchema>

export const StocksSnapshotTickersSchema = v.partial(
  v.object({
    tickers: v.pipe(
      v.array(
        v.partial(
          v.object({
            day: v.pipe(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                dv: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The volume including fractional shares, respresented as a string.',
                    ),
                  ),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                otc: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    ),
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
              }),
              v.description('The most recent daily bar for this ticker.'),
            ),
            fmv: v.pipe(
              v.number(),
              v.description(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
            ),
            lastQuote: v.pipe(
              v.object({
                P: v.pipe(v.number(), v.description('The ask price.')),
                S: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ask size in lots.')),
                p: v.pipe(v.number(), v.description('The bid price.')),
                s: v.pipe(v.pipe(v.number(), v.integer()), v.description('The bid size in lots.')),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  ),
                ),
              }),
              v.description(
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              ),
            ),
            lastTrade: v.pipe(
              v.object({
                c: v.pipe(
                  v.array(
                    v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.')),
                  ),
                  v.description(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ),
                ds: v.pipe(
                  v.string(),
                  v.description(
                    'The size of the trade including fractional shares, respresented as a string.',
                  ),
                ),
                i: v.pipe(
                  v.string(),
                  v.description(
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                  ),
                ),
                p: v.pipe(
                  v.number(),
                  v.description(
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                  ),
                ),
                s: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The size (volume) of the trade.'),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  ),
                ),
                x: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  ),
                ),
              }),
              v.description(
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              ),
            ),
            min: v.pipe(
              v.object({
                av: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The accumulated volume.'),
                ),
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                dav: v.pipe(
                  v.string(),
                  v.description(
                    'The accumulated volume including fractional shares, respresented as a string.',
                  ),
                ),
                dv: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The volume including fractional shares, respresented as a string.',
                    ),
                  ),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                n: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of transactions in the aggregate window.'),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                otc: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    ),
                  ),
                ),
                t: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
              }),
              v.description('The most recent minute bar for this ticker.'),
            ),
            prevDay: v.pipe(
              v.object({
                c: v.pipe(
                  v.number(),
                  v.description('The close price for the symbol in the given time period.'),
                ),
                h: v.pipe(
                  v.number(),
                  v.description('The highest price for the symbol in the given time period.'),
                ),
                l: v.pipe(
                  v.number(),
                  v.description('The lowest price for the symbol in the given time period.'),
                ),
                o: v.pipe(
                  v.number(),
                  v.description('The open price for the symbol in the given time period.'),
                ),
                otc: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    ),
                  ),
                ),
                v: v.pipe(
                  v.number(),
                  v.description('The trading volume of the symbol in the given time period.'),
                ),
                vw: v.pipe(v.number(), v.description('The volume weighted average price.')),
              }),
              v.description("The previous day's bar for this ticker."),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('The exchange symbol that this item is traded under.'),
            ),
            todaysChange: v.pipe(
              v.number(),
              v.description('The value of the change from the previous day.'),
            ),
            todaysChangePerc: v.pipe(
              v.number(),
              v.description('The percentage change since the previous day.'),
            ),
            updated: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The last updated timestamp.'),
            ),
          }),
        ),
      ),
      v.description('An array of snapshot data for the specified tickers.'),
    ),
  }),
)

export type StocksSnapshotTickers = v.InferOutput<typeof StocksSnapshotTickersSchema>

export const StocksTickerResultsOTCSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          otc: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
            ),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type StocksTickerResultsOTC = v.InferOutput<typeof StocksTickerResultsOTCSchema>

export const StocksV2BaseSchema = v.object({
  T: v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
  f: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    ),
  ),
  q: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
    ),
  ),
  t: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    ),
  ),
  y: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    ),
  ),
})

export type StocksV2Base = v.InferOutput<typeof StocksV2BaseSchema>

export const StocksV2NBBOSchema = v.intersect([
  v.object({
    T: v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
    f: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
      ),
    ),
    q: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      ),
    ),
    t: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      ),
    ),
    y: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
      ),
    ),
  }),
  v.object({
    P: v.pipe(v.number(), v.description('The ask price.')),
    S: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The ask size. This represents the number of shares sellers are offering at the given ask price.',
      ),
    ),
    X: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
    ),
    c: v.pipe(
      v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
      v.description(
        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
      ),
    ),
    i: v.pipe(
      v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The indicator code.\n'))),
      v.description(
        'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
      ),
    ),
    p: v.pipe(v.number(), v.description('The bid price.')),
    s: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
      ),
    ),
    x: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
    ),
    z: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      ),
    ),
  }),
])

export type StocksV2NBBO = v.InferOutput<typeof StocksV2NBBOSchema>

export const StocksV2NBBOsSchema = v.partial(
  v.object({
    results: v.array(
      v.intersect([
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          f: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            ),
          ),
          q: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            ),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            ),
          ),
          y: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            ),
          ),
        }),
        v.object({
          P: v.pipe(v.number(), v.description('The ask price.')),
          S: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            ),
          ),
          X: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
          ),
          c: v.pipe(
            v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
            v.description(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          ),
          i: v.pipe(
            v.array(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('The indicator code.\n')),
            ),
            v.description(
              'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
            ),
          ),
          p: v.pipe(v.number(), v.description('The bid price.')),
          s: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            ),
          ),
          x: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
          ),
          z: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
            ),
          ),
        }),
      ]),
    ),
  }),
)

export type StocksV2NBBOs = v.InferOutput<typeof StocksV2NBBOsSchema>

export const StocksV2TradeSchema = v.intersect([
  v.object({
    T: v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
    f: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
      ),
    ),
    q: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      ),
    ),
    t: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      ),
    ),
    y: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
      ),
    ),
  }),
  v.object({
    c: v.pipe(
      v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
      v.description(
        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
      ),
    ),
    e: v.pipe(v.pipe(v.number(), v.integer()), v.description('The trade correction indicator.\n')),
    i: v.pipe(
      v.string(),
      v.description(
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      ),
    ),
    p: v.pipe(
      v.number(),
      v.description(
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      ),
    ),
    r: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID for the Trade Reporting Facility where the trade took place.\n'),
    ),
    s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
    x: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
    ),
    z: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      ),
    ),
  }),
])

export type StocksV2Trade = v.InferOutput<typeof StocksV2TradeSchema>

export const StocksV2TradesSchema = v.partial(
  v.object({
    results: v.array(
      v.intersect([
        v.object({
          T: v.pipe(
            v.string(),
            v.description('The exchange symbol that this item is traded under.'),
          ),
          f: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            ),
          ),
          q: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            ),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            ),
          ),
          y: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            ),
          ),
        }),
        v.object({
          c: v.pipe(
            v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('The condition code.'))),
            v.description(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          ),
          e: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The trade correction indicator.\n'),
          ),
          i: v.pipe(
            v.string(),
            v.description(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            ),
          ),
          p: v.pipe(
            v.number(),
            v.description(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            ),
          ),
          r: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID for the Trade Reporting Facility where the trade took place.\n'),
          ),
          s: v.pipe(v.number(), v.description('The size of a trade (also known as volume).\n')),
          x: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
          ),
          z: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
            ),
          ),
        }),
      ]),
    ),
  }),
)

export type StocksV2Trades = v.InferOutput<typeof StocksV2TradesSchema>

export const SymbolPairSchema = v.pipe(
  v.string(),
  v.description('The symbol pair that was evaluated from the request.'),
)

export type SymbolPair = v.InferOutput<typeof SymbolPairSchema>

export const TapeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
  ),
)

export type Tape = v.InferOutput<typeof TapeSchema>

export const TickerBaseSchema = v.object({
  ticker: v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
})

export type TickerBase = v.InferOutput<typeof TickerBaseSchema>

export const TickerResultsSchema = v.partial(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          c: v.pipe(
            v.number(),
            v.description('The close price for the symbol in the given time period.'),
          ),
          h: v.pipe(
            v.number(),
            v.description('The highest price for the symbol in the given time period.'),
          ),
          l: v.pipe(
            v.number(),
            v.description('The lowest price for the symbol in the given time period.'),
          ),
          n: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of transactions in the aggregate window.'),
            ),
          ),
          o: v.pipe(
            v.number(),
            v.description('The open price for the symbol in the given time period.'),
          ),
          t: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
          ),
          v: v.pipe(
            v.number(),
            v.description('The trading volume of the symbol in the given time period.'),
          ),
          vw: v.optional(v.pipe(v.number(), v.description('The volume weighted average price.'))),
        }),
      ),
      v.description('An array of results containing the requested data.'),
    ),
  }),
)

export type TickerResults = v.InferOutput<typeof TickerResultsSchema>

export const TickerSymbolSchema = v.pipe(
  v.string(),
  v.description('The exchange symbol that this item is traded under.'),
)

export type TickerSymbol = v.InferOutput<typeof TickerSymbolSchema>

export const TimestampSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The Unix millisecond timestamp for the start of the aggregate window.'),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimestampExchangeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  ),
)

export type TimestampExchange = v.InferOutput<typeof TimestampExchangeSchema>

export const TimestampSIPSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  ),
)

export type TimestampSIP = v.InferOutput<typeof TimestampSIPSchema>

export const TimestampTRFSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  ),
)

export type TimestampTRF = v.InferOutput<typeof TimestampTRFSchema>

export const TodaysChangeSchema = v.pipe(
  v.number(),
  v.description('The value of the change from the previous day.'),
)

export type TodaysChange = v.InferOutput<typeof TodaysChangeSchema>

export const TodaysChangePercSchema = v.pipe(
  v.number(),
  v.description('The percentage change since the previous day.'),
)

export type TodaysChangePerc = v.InferOutput<typeof TodaysChangePercSchema>

export const TradeDetailsMapItemSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the trade detail item')),
    type: v.pipe(v.string(), v.description('Actual type of the trade detail item')),
  }),
)

export type TradeDetailsMapItem = v.InferOutput<typeof TradeDetailsMapItemSchema>

export const TradeExchangeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The exchange that this trade happened on.'),
)

export type TradeExchange = v.InferOutput<typeof TradeExchangeSchema>

export const TradeIdSchema = v.pipe(
  v.string(),
  v.description(
    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
  ),
)

export type TradeId = v.InferOutput<typeof TradeIdSchema>

export const UpdatedSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The last updated timestamp.'),
)

export type Updated = v.InferOutput<typeof UpdatedSchema>

export const V1LastBaseSchema = v.object({
  request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
  symbol: v.pipe(v.string(), v.description('The exchange symbol that this item is traded under.')),
})

export type V1LastBase = v.InferOutput<typeof V1LastBaseSchema>

export const V2AggsBaseSchema = v.object({
  adjusted: v.pipe(
    v.boolean(),
    v.description('Whether or not this response was adjusted for splits.'),
  ),
  queryCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of aggregates (minute or day) used to generate the response.'),
  ),
  request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
  resultsCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of results for this request.'),
  ),
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
})

export type V2AggsBase = v.InferOutput<typeof V2AggsBaseSchema>

export const V2LastBaseSchema = v.object({
  request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
  status: v.pipe(v.string(), v.description("The status of this request's response.")),
})

export type V2LastBase = v.InferOutput<typeof V2LastBaseSchema>

export const V2TicksBaseSchema = v.partial(
  v.object({
    db_latency: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Latency in milliseconds for the query results from the database.'),
    ),
    results_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of results for this request.'),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Whether or not this query was executed successfully.'),
    ),
    ticker: v.pipe(
      v.string(),
      v.description('The exchange symbol that this item is traded under.'),
    ),
  }),
)

export type V2TicksBase = v.InferOutput<typeof V2TicksBaseSchema>

export const VolumeSchema = v.pipe(
  v.number(),
  v.description('The trading volume of the symbol in the given time period.'),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const VolumeWeightSchema = v.pipe(
  v.number(),
  v.description('The volume weighted average price.'),
)

export type VolumeWeight = v.InferOutput<typeof VolumeWeightSchema>

export const AggregateAdjustedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const AggregateDateParamsSchema = v.string()
export const AggregateLimitMax50000ParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const AggregateMultiplierParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const AggregateSortParamsSchema = v.picklist(['asc', 'desc'])
export const AggregateTimeFromParamsSchema = v.string()
export const AggregateTimeToParamsSchema = v.string()
export const AggregateTimespanParamsSchema = v.picklist([
  'second',
  'minute',
  'hour',
  'day',
  'week',
  'month',
  'quarter',
  'year',
])
export const CryptoTickerPathParamParamsSchema = v.string()
export const CryptoTickersQueryParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ForexTickerPathParamParamsSchema = v.string()
export const ForexTickersQueryParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const GeneralTickerPathParamParamsSchema = v.string()
export const IncludeOTCParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IndicesAggregateTimeFromParamsSchema = v.string()
export const IndicesAggregateTimeToParamsSchema = v.string()
export const IndicesTickerPathParamParamsSchema = v.string()
export const LimitMax10000ParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LimitMax50000ParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LimitNoMaxParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const OptionsTickerPathParamParamsSchema = v.string()
export const ReverseOrderParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const SnapshotDirectionParamsSchema = v.picklist(['gainers', 'losers'])
export const StocksTickerPathParamParamsSchema = v.string()
export const TickersQueryParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' }

export const ConflictResponse = { description: 'Parameter is invalid or incorrect.' }
export const DefaultErrorResponse = { description: 'Unexpected error' }
export const NotFoundResponse = { description: 'The specified resource was not found' }
export const UnauthorizedResponse = {
  description: 'Unauthorized - Check our API Key and account status',
}
