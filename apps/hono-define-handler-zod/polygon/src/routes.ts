import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdjustedSchema = z
  .boolean()
  .meta({ description: 'Whether or not this response was adjusted for splits.' })

export type Adjusted = z.infer<typeof AdjustedSchema>

export const AskExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })

export type AskExchangeId = z.infer<typeof AskExchangeIdSchema>

export const AskPriceSchema = z.number().meta({ description: 'The ask price.' })

export type AskPrice = z.infer<typeof AskPriceSchema>

export const AskSizeSchema = z
  .int()
  .meta({
    description:
      'The ask size. This represents the number of shares sellers are offering at the given ask price.',
  })

export type AskSize = z.infer<typeof AskSizeSchema>

export const BidExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })

export type BidExchangeId = z.infer<typeof BidExchangeIdSchema>

export const BidPriceSchema = z.number().meta({ description: 'The bid price.' })

export type BidPrice = z.infer<typeof BidPriceSchema>

export const BidSizeSchema = z
  .int()
  .meta({
    description:
      'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
  })

export type BidSize = z.infer<typeof BidSizeSchema>

export const CloseSchema = z
  .number()
  .meta({ description: 'The close price for the symbol in the given time period.' })

export type Close = z.infer<typeof CloseSchema>

export const CloseIndicesSchema = z
  .number()
  .meta({ description: 'The close value for the symbol in the given time period.' })

export type CloseIndices = z.infer<typeof CloseIndicesSchema>

export const CompanySchema = z.object({
  active: z
    .boolean()
    .meta({
      description:
        'Indicates if the security is actively listed.  If false, this means the company is no longer listed and cannot be traded.',
    })
    .exactOptional(),
  bloomberg: z.string().meta({ description: 'The Bloomberg guid for the symbol.' }).exactOptional(),
  ceo: z.string().meta({ description: "The name of the company's current CEO." }).exactOptional(),
  cik: z
    .string()
    .meta({ description: 'The official CIK guid used for SEC database/filings.' })
    .exactOptional(),
  country: z
    .string()
    .meta({ description: 'The country in which the company is registered.' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'A description of the company and what they do/offer.' })
    .exactOptional(),
  employees: z
    .int()
    .meta({ description: 'The approximate number of employees for the company.' })
    .exactOptional(),
  exchange: z.string().meta({ description: "The symbol's primary exchange." }).exactOptional(),
  exchangeSymbol: z
    .string()
    .meta({ description: "The exchange code (id) of the symbol's primary exchange." })
    .exactOptional(),
  figi: z
    .string()
    .meta({
      description:
        'The OpenFigi project guid for the symbol. (<a rel="nofollow" target="_blank" href="https://openfigi.com/">https://openfigi.com/</a>)',
    })
    .exactOptional(),
  hq_address: z
    .string()
    .meta({ description: "The street address for the company's headquarters." })
    .exactOptional(),
  hq_country: z
    .string()
    .meta({ description: "The country in which the company's headquarters is located." })
    .exactOptional(),
  hq_state: z
    .string()
    .meta({ description: "The state in which the company's headquarters is located." })
    .exactOptional(),
  industry: z
    .string()
    .meta({ description: 'The industry in which the company operates.' })
    .exactOptional(),
  lei: z
    .string()
    .meta({
      description:
        'The Legal Entity Identifier (LEI) guid for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Legal_Entity_Identifier">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
    })
    .exactOptional(),
  listdate: z.iso
    .date()
    .meta({ description: 'The date that the symbol was listed on the exchange.' })
    .exactOptional(),
  logo: z.string().meta({ description: "The URL of the entity's logo." }).exactOptional(),
  marketcap: z
    .int()
    .meta({ description: 'The current market cap for the company.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the company/entity.' }).exactOptional(),
  phone: z
    .string()
    .meta({
      description: 'The phone number for the company. This is usually a corporate contact number.',
    })
    .exactOptional(),
  sector: z
    .string()
    .meta({ description: 'The sector of the indsutry in which the symbol operates.' })
    .exactOptional(),
  sic: z
    .int()
    .meta({
      description:
        'Standard Industrial Classification (SIC) id for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Standard_Industrial_Classification">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
    })
    .exactOptional(),
  similar: z
    .array(z.string().meta({ description: 'The exchange symbol that this item is traded under.' }))
    .meta({ description: 'A list of ticker symbols for similar companies.' })
    .exactOptional(),
  symbol: z
    .string()
    .meta({ description: 'The exchange symbol that this item is traded under.' })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ description: 'A list of words related to the company.' }))
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type or class of the security.  (<a alt="Full List of Ticker Types" href="https://massive.com/docs/rest/stocks/tickers/ticker-types">Full List of Ticker Types</a>)',
    })
    .exactOptional(),
  updated: z.iso
    .date()
    .meta({ description: 'The last time this company record was updated.' })
    .exactOptional(),
  url: z.string().meta({ description: "The URL of the company's website" }).exactOptional(),
})

export type Company = z.infer<typeof CompanySchema>

export const ConditionTypeMapSchema = z.object({
  condition: z
    .string()
    .meta({
      description:
        'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
    })
    .exactOptional(),
})

export type ConditionTypeMap = z.infer<typeof ConditionTypeMapSchema>

export const ConditionsSchema = z
  .array(z.int().meta({ description: 'The condition code.' }))
  .meta({
    description:
      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
  })

export type Conditions = z.infer<typeof ConditionsSchema>

export const ConditionsCryptoSchema = z
  .array(z.int().meta({ description: 'The condition code.' }))
  .meta({
    description:
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  })

export type ConditionsCrypto = z.infer<typeof ConditionsCryptoSchema>

export const CountSchema = z
  .int()
  .meta({ description: 'The total number of results for this request.' })

export type Count = z.infer<typeof CountSchema>

export const CryptoExchangeSchema = z.array(
  z.object({
    id: z
      .int()
      .meta({
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
    market: z
      .string()
      .meta({ description: 'Market data type this exchange contains ( crypto only currently )' }),
    name: z.string().meta({ description: 'Name of the exchange' }),
    type: z.string().meta({ description: 'Type of exchange feed' }),
    url: z.string().meta({ description: 'URL of this exchange' }),
  }),
)

export type CryptoExchange = z.infer<typeof CryptoExchangeSchema>

export const CryptoGroupedResultsSchema = z.object({
  results: z
    .array(
      z.object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the end of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type CryptoGroupedResults = z.infer<typeof CryptoGroupedResultsSchema>

export const CryptoHistoricTradesSchema = z.object({
  day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
  map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
  msLatency: z.int().meta({ description: 'The milliseconds of latency for the query results.' }),
  symbol: z.string().meta({ description: 'The symbol pair that was evaluated from the request.' }),
  ticks: z.array(
    z.object({
      c: z
        .array(z.int().meta({ description: 'The condition code.' }))
        .meta({
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        }),
      i: z
        .string()
        .meta({
          description:
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        }),
      p: z
        .number()
        .meta({
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        }),
      s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
      t: z
        .int()
        .meta({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      x: z
        .int()
        .meta({
          description:
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        }),
    }),
  ),
})

export type CryptoHistoricTrades = z.infer<typeof CryptoHistoricTradesSchema>

export const CryptoLastTradeSchema = z.object({
  last: z
    .object({
      conditions: z
        .array(z.int().meta({ description: 'The condition code.' }))
        .meta({
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        }),
      exchange: z
        .int()
        .meta({
          description:
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        }),
      price: z
        .number()
        .meta({
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        }),
      size: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
      timestamp: z
        .int()
        .meta({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
    })
    .exactOptional(),
  symbol: z.string().meta({ description: 'The symbol pair that was evaluated from the request.' }),
})

export type CryptoLastTrade = z.infer<typeof CryptoLastTradeSchema>

export const CryptoOpenCloseSchema = z.object({
  close: z
    .number()
    .meta({ description: 'The close price for the symbol in the given time period.' }),
  closingTrades: z
    .array(
      z.object({
        c: z
          .array(z.int().meta({ description: 'The condition code.' }))
          .meta({
            description:
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          }),
        i: z
          .string()
          .meta({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          }),
        p: z
          .number()
          .meta({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          }),
        s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        x: z
          .int()
          .meta({
            description:
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
          }),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' }),
  day: z.iso.date().meta({ description: 'The date requested.' }),
  isUTC: z.boolean().meta({ description: 'Whether or not the timestamps are in UTC timezone.' }),
  open: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  openTrades: z
    .array(
      z.object({
        c: z
          .array(z.int().meta({ description: 'The condition code.' }))
          .meta({
            description:
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          }),
        i: z
          .string()
          .meta({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
          }),
        p: z
          .number()
          .meta({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
          }),
        s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        x: z
          .int()
          .meta({
            description:
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
          }),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' }),
  symbol: z.string().meta({ description: 'The symbol pair that was evaluated from the request.' }),
})

export type CryptoOpenClose = z.infer<typeof CryptoOpenCloseSchema>

export const CryptoSnapshotMinuteSchema = z.object({
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  t: z
    .int()
    .meta({ description: 'The Unix millisecond timestamp for the start of the aggregate window.' }),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
  vw: z.number().meta({ description: 'The volume weighted average price.' }),
})

export type CryptoSnapshotMinute = z.infer<typeof CryptoSnapshotMinuteSchema>

export const CryptoSnapshotTickerSchema = z.object({
  ticker: z
    .object({
      day: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          vw: z.number().meta({ description: 'The volume weighted average price.' }),
        })
        .meta({ description: 'The most recent daily bar for this ticker.' }),
      fmv: z
        .number()
        .meta({
          description:
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
        })
        .exactOptional(),
      lastTrade: z
        .object({
          c: z
            .array(z.int().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            }),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
          s: z.number().meta({ description: 'The size (volume) of the trade.' }),
          t: z
            .int()
            .meta({
              description:
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            }),
        })
        .meta({ description: 'The most recent trade for this ticker.' }),
      min: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          t: z
            .int()
            .meta({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          vw: z.number().meta({ description: 'The volume weighted average price.' }),
        })
        .meta({ description: 'The most recent minute bar for this ticker.' }),
      prevDay: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          vw: z.number().meta({ description: 'The volume weighted average price.' }),
        })
        .meta({ description: "The previous day's bar for this ticker." }),
      ticker: z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' }),
      todaysChange: z
        .number()
        .meta({ description: 'The value of the change from the previous day.' }),
      todaysChangePerc: z
        .number()
        .meta({ description: 'The percentage change since the previous day.' }),
      updated: z.int().meta({ description: 'The last updated timestamp.' }),
    })
    .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
    .exactOptional(),
})

export type CryptoSnapshotTicker = z.infer<typeof CryptoSnapshotTickerSchema>

export const CryptoSnapshotTickerFullBookSchema = z.object({
  data: z
    .object({
      askCount: z.number().meta({ description: 'The combined total number of asks in the book.' }),
      asks: z.array(
        z.object({
          p: z.number().meta({ description: 'The price of this book level.' }),
          x: z
            .object({})
            .meta({
              description:
                'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
            }),
        }),
      ),
      bidCount: z.number().meta({ description: 'The combined total number of bids in the book.' }),
      bids: z.array(
        z.object({
          p: z.number().meta({ description: 'The price of this book level.' }),
          x: z
            .object({})
            .meta({
              description:
                'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
            }),
        }),
      ),
      spread: z
        .number()
        .meta({
          description:
            'The difference between the best bid and the best ask price across exchanges.',
        }),
      ticker: z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' }),
      updated: z.int().meta({ description: 'The last updated timestamp.' }),
    })
    .exactOptional(),
})

export type CryptoSnapshotTickerFullBook = z.infer<typeof CryptoSnapshotTickerFullBookSchema>

export const CryptoSnapshotTickersSchema = z.object({
  tickers: z
    .array(
      z.object({
        day: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z.number().meta({ description: 'The volume weighted average price.' }),
          })
          .meta({ description: 'The most recent daily bar for this ticker.' }),
        fmv: z
          .number()
          .meta({
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          })
          .exactOptional(),
        lastTrade: z
          .object({
            c: z
              .array(z.int().meta({ description: 'The condition code.' }))
              .meta({
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              }),
            i: z
              .string()
              .meta({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
            p: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
            s: z.number().meta({ description: 'The size (volume) of the trade.' }),
            t: z
              .int()
              .meta({
                description:
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              }),
            x: z
              .int()
              .meta({
                description:
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              }),
          })
          .meta({ description: 'The most recent trade for this ticker.' }),
        min: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z.number().meta({ description: 'The volume weighted average price.' }),
          })
          .meta({ description: 'The most recent minute bar for this ticker.' }),
        prevDay: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z.number().meta({ description: 'The volume weighted average price.' }),
          })
          .meta({ description: "The previous day's bar for this ticker." }),
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
        todaysChange: z
          .number()
          .meta({ description: 'The value of the change from the previous day.' }),
        todaysChangePerc: z
          .number()
          .meta({ description: 'The percentage change since the previous day.' }),
        updated: z.int().meta({ description: 'The last updated timestamp.' }),
      }),
    )
    .meta({ description: 'An array of snapshot data for the specified tickers.' })
    .exactOptional(),
})

export type CryptoSnapshotTickers = z.infer<typeof CryptoSnapshotTickersSchema>

export const CryptoTickSchema = z.object({
  c: z
    .array(z.int().meta({ description: 'The condition code.' }))
    .meta({
      description:
        'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
    }),
  i: z
    .string()
    .meta({
      description:
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
    }),
  p: z
    .number()
    .meta({
      description:
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
    }),
  s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
  t: z
    .int()
    .meta({ description: 'The Unix millisecond timestamp for the start of the aggregate window.' }),
  x: z
    .int()
    .meta({
      description:
        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
    }),
})

export type CryptoTick = z.infer<typeof CryptoTickSchema>

export const CryptoTradeExchangeSchema = z
  .int()
  .meta({
    description:
      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  })

export type CryptoTradeExchange = z.infer<typeof CryptoTradeExchangeSchema>

export const DateSchema = z.xor([z.iso.datetime({ offset: true }), z.iso.date()])

export type Date = z.infer<typeof DateSchema>

export const ExchangeSchema = z.array(
  z.object({
    code: z
      .string()
      .meta({
        description:
          'A unique identifier for the exchange internal to Massive.  This is not an industry code or ISO standard.',
      })
      .exactOptional(),
    id: z.number().meta({ description: 'The ID of the exchange.' }).exactOptional(),
    market: z
      .string()
      .meta({ description: 'The market data type that this exchange contains.' })
      .exactOptional(),
    mic: z
      .string()
      .meta({
        description:
          'The Market Identification Code or MIC as defined in ISO 10383 (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Market_Identifier_Code">https://en.wikipedia.org/wiki/Market_Identifier_Code</a>).',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the exchange.' }).exactOptional(),
    tape: z.string().meta({ description: 'The tape id of the exchange.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of exchange.\n- TRF = Trade Reporting Facility\n- exchange = Reporting exchange on the tape\n',
      })
      .exactOptional(),
  }),
)

export type Exchange = z.infer<typeof ExchangeSchema>

export const ExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })

export type ExchangeId = z.infer<typeof ExchangeIdSchema>

export const FinancialSchema = z.object({
  cashChange: z
    .int()
    .meta({ examples: [7202000000] })
    .exactOptional(),
  cashFlow: z
    .int()
    .meta({ examples: [28293000000] })
    .exactOptional(),
  costOfRevenue: z
    .int()
    .meta({ examples: [54381000000] })
    .exactOptional(),
  currentAssets: z
    .int()
    .meta({ examples: [143810000000] })
    .exactOptional(),
  currentCash: z
    .int()
    .meta({ examples: [27491000000] })
    .exactOptional(),
  currentDebt: z
    .int()
    .meta({ examples: [18478000000] })
    .exactOptional(),
  grossProfit: z
    .int()
    .meta({ examples: [33912000000] })
    .exactOptional(),
  netIncome: z
    .int()
    .meta({ examples: [20065000000] })
    .exactOptional(),
  operatingExpense: z
    .int()
    .meta({ examples: [7638000000] })
    .exactOptional(),
  operatingGainsLosses: z.number().exactOptional(),
  operatingIncome: z
    .int()
    .meta({ examples: [26274000000] })
    .exactOptional(),
  operatingRevenue: z
    .int()
    .meta({ examples: [88293000000] })
    .exactOptional(),
  reportDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Report Date', examples: ['2017-12-31T00:00:00.000Z'] }),
  reportDateStr: z
    .string()
    .meta({ description: 'Report date as non date format', examples: ['2017-12-31'] }),
  researchAndDevelopment: z
    .int()
    .meta({ examples: [3407000000] })
    .exactOptional(),
  shareholderEquity: z
    .int()
    .meta({ examples: [140199000000] })
    .exactOptional(),
  symbol: z.string().meta({ description: 'Stock Symbol', examples: ['AAPL'] }),
  totalAssets: z
    .int()
    .meta({ examples: [406794000000] })
    .exactOptional(),
  totalCash: z
    .int()
    .meta({ examples: [77153000000] })
    .exactOptional(),
  totalDebt: z
    .int()
    .meta({ examples: [122400000000] })
    .exactOptional(),
  totalLiabilities: z
    .int()
    .meta({ examples: [266595000000] })
    .exactOptional(),
  totalRevenue: z
    .int()
    .meta({ examples: [88293000000] })
    .exactOptional(),
})

export type Financial = z.infer<typeof FinancialSchema>

export const FinancialsSchema = z
  .looseObject({
    EBITDAMargin: z.number().exactOptional(),
    accumulatedOtherComprehensiveIncome: z.int().exactOptional(),
    accumulatedRetainedEarningsDeficit: z.int().exactOptional(),
    assetTurnover: z.int().exactOptional(),
    assets: z.int().exactOptional(),
    assetsAverage: z.int().exactOptional(),
    assetsCurrent: z.int().exactOptional(),
    assetsNonCurrent: z.int().exactOptional(),
    averageEquity: z.int().exactOptional(),
    bookValuePerShare: z.number().exactOptional(),
    calendarDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-03-31'] })
      .exactOptional(),
    capitalExpenditure: z.int().exactOptional(),
    cashAndEquivalents: z.int().exactOptional(),
    cashAndEquivalentsUSD: z.int().exactOptional(),
    consolidatedIncome: z.int().exactOptional(),
    costOfRevenue: z.int().exactOptional(),
    currentLiabilities: z.int().exactOptional(),
    currentRatio: z.number().exactOptional(),
    debt: z.int().exactOptional(),
    debtCurrent: z.int().exactOptional(),
    debtNonCurrent: z.int().exactOptional(),
    debtToEquityRatio: z.number().exactOptional(),
    debtUSD: z.int().exactOptional(),
    deferredRevenue: z.int().exactOptional(),
    deposits: z.int().exactOptional(),
    depreciationAmortizationAndAccretion: z.int().exactOptional(),
    dividendYield: z.int().exactOptional(),
    dividendsPerBasicCommonShare: z.int().exactOptional(),
    earningBeforeInterestTaxes: z.int().exactOptional(),
    earningBeforeInterestTaxesUSD: z.int().exactOptional(),
    earningsBeforeInterestTaxesDepreciationAmortization: z.int().exactOptional(),
    earningsBeforeInterestTaxesDepreciationAmortizationUSD: z.int().exactOptional(),
    earningsBeforeTax: z.int().exactOptional(),
    earningsPerBasicShare: z.number().exactOptional(),
    earningsPerBasicShareUSD: z.number().exactOptional(),
    earningsPerDilutedShare: z.number().exactOptional(),
    effectOfExchangeRateChangesOnCash: z.int().exactOptional(),
    enterpriseValue: z.int().exactOptional(),
    enterpriseValueOverEBIT: z.int().exactOptional(),
    enterpriseValueOverEBITDA: z.number().exactOptional(),
    foreignCurrencyUSDExchangeRate: z.int().exactOptional(),
    freeCashFlow: z.int().exactOptional(),
    freeCashFlowPerShare: z.number().exactOptional(),
    goodwillAndIntangibleAssets: z.int().exactOptional(),
    grossMargin: z.number().exactOptional(),
    grossProfit: z.int().exactOptional(),
    incomeTaxExpense: z.int().exactOptional(),
    interestExpense: z.int().exactOptional(),
    inventory: z.int().exactOptional(),
    investedCapital: z.int().exactOptional(),
    investedCapitalAverage: z.int().exactOptional(),
    investments: z.int().exactOptional(),
    investmentsCurrent: z.int().exactOptional(),
    investmentsNonCurrent: z.int().exactOptional(),
    issuanceDebtSecurities: z.int().exactOptional(),
    issuanceEquityShares: z.int().exactOptional(),
    liabilitiesNonCurrent: z.int().exactOptional(),
    marketCapitalization: z.int().exactOptional(),
    netCashFlow: z.int().exactOptional(),
    netCashFlowBusinessAcquisitionsDisposals: z.int().exactOptional(),
    netCashFlowFromFinancing: z.int().exactOptional(),
    netCashFlowFromInvesting: z.int().exactOptional(),
    netCashFlowFromOperations: z.int().exactOptional(),
    netCashFlowInvestmentAcquisitionsDisposals: z.int().exactOptional(),
    netIncome: z.int().exactOptional(),
    netIncomeCommonStock: z.int().exactOptional(),
    netIncomeCommonStockUSD: z.int().exactOptional(),
    netIncomeToNonControllingInterests: z.int().exactOptional(),
    netLossIncomeFromDiscontinuedOperations: z.int().exactOptional(),
    operatingExpenses: z.int().exactOptional(),
    operatingIncome: z.int().exactOptional(),
    paymentDividendsOtherCashDistributions: z.int().exactOptional(),
    payoutRatio: z.int().exactOptional(),
    period: z
      .enum(['Q', 'T', 'QA', 'TA', 'Y', 'YA'])
      .meta({ description: 'Reporting period.', examples: ['Q'] })
      .exactOptional(),
    preferredDividendsIncomeStatementImpact: z.int().exactOptional(),
    priceEarnings: z.number().exactOptional(),
    priceSales: z.number().exactOptional(),
    priceToBookValue: z.number().exactOptional(),
    priceToEarningsRatio: z.number().exactOptional(),
    priceToSalesRatio: z.number().exactOptional(),
    profitMargin: z.number().exactOptional(),
    propertyPlantEquipmentNet: z.int().exactOptional(),
    reportPeriod: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-03-31'] })
      .exactOptional(),
    researchAndDevelopmentExpense: z.int().exactOptional(),
    returnOnAverageAssets: z.int().exactOptional(),
    returnOnAverageEquity: z.int().exactOptional(),
    returnOnInvestedCapital: z.int().exactOptional(),
    returnOnSales: z.number().exactOptional(),
    revenues: z.int().exactOptional(),
    revenuesUSD: z.int().exactOptional(),
    salesPerShare: z.number().exactOptional(),
    sellingGeneralAndAdministrativeExpense: z.int().exactOptional(),
    shareBasedCompensation: z.int().exactOptional(),
    shareFactor: z.int().exactOptional(),
    sharePriceAdjustedClose: z.number().exactOptional(),
    shareholdersEquity: z.int().exactOptional(),
    shareholdersEquityUSD: z.int().exactOptional(),
    shares: z.int().exactOptional(),
    tangibleAssetValue: z.int().exactOptional(),
    tangibleAssetsBookValuePerShare: z.number().exactOptional(),
    taxAssets: z.int().exactOptional(),
    taxLiabilities: z.int().exactOptional(),
    ticker: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
    totalLiabilities: z.int().exactOptional(),
    tradeAndNonTradePayables: z.int().exactOptional(),
    tradeAndNonTradeReceivables: z.int().exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['1999-03-28'] })
      .exactOptional(),
    weightedAverageShares: z.int().exactOptional(),
    weightedAverageSharesDiluted: z.int().exactOptional(),
    workingCapital: z.int().exactOptional(),
  })
  .refine((val) =>
    ['exDate', 'paymentDate', 'ratio', 'tofactor', 'forfactor'].every((key) => key in val),
  )
  .meta({ description: 'Financials' })

export type Financials = z.infer<typeof FinancialsSchema>

export const FmvSchema = z
  .number()
  .meta({
    description:
      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
  })

export type Fmv = z.infer<typeof FmvSchema>

export const ForexConversionSchema = z.object({
  converted: z.number().meta({ description: 'The result of the conversion.' }),
  from: z.string().meta({ description: 'The "from" currency symbol.' }),
  initialAmount: z.number().meta({ description: 'The amount to convert.' }),
  last: z
    .object({
      ask: z.number().meta({ description: 'The ask price.' }),
      bid: z.number().meta({ description: 'The bid price.' }),
      exchange: z
        .int()
        .meta({
          description:
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        }),
      timestamp: z
        .int()
        .meta({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
    })
    .exactOptional(),
  to: z.string().meta({ description: 'The "to" currency symbol.' }),
})

export type ForexConversion = z.infer<typeof ForexConversionSchema>

export const ForexExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })

export type ForexExchangeId = z.infer<typeof ForexExchangeIdSchema>

export const ForexGroupedResultsSchema = z.object({
  results: z
    .array(
      z.object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the end of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type ForexGroupedResults = z.infer<typeof ForexGroupedResultsSchema>

export const ForexHistoricTradesSchema = z.object({
  day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
  map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
  msLatency: z.int().meta({ description: 'The milliseconds of latency for the query results.' }),
  pair: z.string().meta({ description: 'The currency pair that was evaluated from the request.' }),
  ticks: z.array(
    z.object({
      a: z.number().meta({ description: 'The ask price.' }),
      b: z.number().meta({ description: 'The bid price.' }),
      t: z
        .int()
        .meta({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      x: z
        .int()
        .meta({
          description:
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        }),
    }),
  ),
})

export type ForexHistoricTrades = z.infer<typeof ForexHistoricTradesSchema>

export const ForexPairLastQuoteSchema = z.object({
  last: z
    .object({
      ask: z.number().meta({ description: 'The ask price.' }),
      bid: z.number().meta({ description: 'The bid price.' }),
      exchange: z
        .int()
        .meta({
          description:
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        }),
      timestamp: z
        .int()
        .meta({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
    })
    .exactOptional(),
  symbol: z.string().meta({ description: 'The symbol pair that was evaluated from the request.' }),
})

export type ForexPairLastQuote = z.infer<typeof ForexPairLastQuoteSchema>

export const ForexPreviousCloseSchema = z.object({
  results: z
    .array(
      z.object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type ForexPreviousClose = z.infer<typeof ForexPreviousCloseSchema>

export const ForexSnapshotLastQuoteSchema = z.object({
  a: z.number().meta({ description: 'The ask price.' }),
  b: z.number().meta({ description: 'The bid price.' }),
  t: z.int().meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
  x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
})

export type ForexSnapshotLastQuote = z.infer<typeof ForexSnapshotLastQuoteSchema>

export const ForexSnapshotPrevDaySchema = z.object({
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
  vw: z.number().meta({ description: 'The volume weighted average price.' }),
})

export type ForexSnapshotPrevDay = z.infer<typeof ForexSnapshotPrevDaySchema>

export const ForexSnapshotTickerSchema = z.object({
  ticker: z
    .object({
      day: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        })
        .meta({
          description:
            'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
        }),
      fmv: z
        .number()
        .meta({
          description:
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
        })
        .exactOptional(),
      lastQuote: z
        .object({
          a: z.number().meta({ description: 'The ask price.' }),
          b: z.number().meta({ description: 'The bid price.' }),
          t: z.int().meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
          x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
        })
        .meta({ description: 'The most recent quote for this ticker.' }),
      min: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' })
            .exactOptional(),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' })
            .exactOptional(),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' })
            .exactOptional(),
          n: z
            .int()
            .meta({ description: 'The number of transactions in the aggregate window.' })
            .exactOptional(),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' })
            .exactOptional(),
          t: z
            .int()
            .meta({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            })
            .exactOptional(),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' })
            .exactOptional(),
        })
        .meta({ description: 'The most recent minute bar for this ticker.' }),
      prevDay: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          vw: z.number().meta({ description: 'The volume weighted average price.' }),
        })
        .meta({
          description:
            "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
        }),
      ticker: z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' }),
      todaysChange: z
        .number()
        .meta({ description: 'The value of the change from the previous day.' }),
      todaysChangePerc: z
        .number()
        .meta({ description: 'The percentage change since the previous day.' }),
      updated: z.int().meta({ description: 'The last updated timestamp.' }),
    })
    .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
    .exactOptional(),
})

export type ForexSnapshotTicker = z.infer<typeof ForexSnapshotTickerSchema>

export const ForexSnapshotTickersSchema = z.object({
  tickers: z
    .array(
      z.object({
        day: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          })
          .meta({
            description:
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
          }),
        fmv: z
          .number()
          .meta({
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          })
          .exactOptional(),
        lastQuote: z
          .object({
            a: z.number().meta({ description: 'The ask price.' }),
            b: z.number().meta({ description: 'The bid price.' }),
            t: z.int().meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
            x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
          })
          .meta({ description: 'The most recent quote for this ticker.' }),
        min: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' })
              .exactOptional(),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' })
              .exactOptional(),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' })
              .exactOptional(),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' })
              .exactOptional(),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              })
              .exactOptional(),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' })
              .exactOptional(),
          })
          .meta({ description: 'The most recent minute bar for this ticker.' }),
        prevDay: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z.number().meta({ description: 'The volume weighted average price.' }),
          })
          .meta({
            description:
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
          }),
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
        todaysChange: z
          .number()
          .meta({ description: 'The value of the change from the previous day.' }),
        todaysChangePerc: z
          .number()
          .meta({ description: 'The percentage change since the previous day.' }),
        updated: z.int().meta({ description: 'The last updated timestamp.' }),
      }),
    )
    .meta({ description: 'An array of snapshot data for the specified tickers.' })
    .exactOptional(),
})

export type ForexSnapshotTickers = z.infer<typeof ForexSnapshotTickersSchema>

export const ForexTickerResultsSchema = z.object({
  results: z
    .array(
      z.object({
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type ForexTickerResults = z.infer<typeof ForexTickerResultsSchema>

export const HighSchema = z
  .number()
  .meta({ description: 'The highest price for the symbol in the given time period.' })

export type High = z.infer<typeof HighSchema>

export const HighIndicesSchema = z
  .number()
  .meta({ description: 'The highest value for the symbol in the given time period.' })

export type HighIndices = z.infer<typeof HighIndicesSchema>

export const IndexAggsBaseSchema = z.object({
  queryCount: z
    .int()
    .meta({
      description: 'The number of aggregates (minute or day) used to generate the response.',
    }),
  request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
  resultsCount: z.int().meta({ description: 'The total number of results for this request.' }),
  status: z.string().meta({ description: "The status of this request's response." }),
})

export type IndexAggsBase = z.infer<typeof IndexAggsBaseSchema>

export const IndicatorsSchema = z
  .array(z.int().meta({ description: 'The indicator code.\n' }))
  .meta({
    description:
      'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
  })

export type Indicators = z.infer<typeof IndicatorsSchema>

export const IndicesGroupedResultsSchema = z.object({
  results: z
    .array(
      z.object({
        c: z
          .number()
          .meta({ description: 'The close value for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest value for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest value for the symbol in the given time period.' }),
        o: z
          .number()
          .meta({ description: 'The open value for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type IndicesGroupedResults = z.infer<typeof IndicesGroupedResultsSchema>

export const IndicesOpenCloseSchema = z.object({
  afterHours: z
    .number()
    .meta({ description: 'The close value of the ticker symbol in after hours trading.' })
    .exactOptional(),
  close: z
    .number()
    .meta({ description: 'The close value for the symbol in the given time period.' }),
  from: z.iso.date().meta({ description: 'The requested date.' }),
  high: z
    .number()
    .meta({ description: 'The highest value for the symbol in the given time period.' }),
  low: z
    .number()
    .meta({ description: 'The lowest value for the symbol in the given time period.' }),
  open: z.number().meta({ description: 'The open value for the symbol in the given time period.' }),
  preMarket: z
    .number()
    .meta({ description: 'The open value of the ticker symbol in pre-market trading.' })
    .exactOptional(),
  status: z.string().meta({ description: "The status of this request's response." }),
  symbol: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
})

export type IndicesOpenClose = z.infer<typeof IndicesOpenCloseSchema>

export const IndicesPreviousCloseResultsSchema = z.object({
  results: z
    .array(
      z.object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .number()
          .meta({ description: 'The close value for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest value for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest value for the symbol in the given time period.' }),
        o: z
          .number()
          .meta({ description: 'The open value for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type IndicesPreviousCloseResults = z.infer<typeof IndicesPreviousCloseResultsSchema>

export const IndicesTickerResultsSchema = z.object({
  results: z
    .array(
      z.object({
        c: z
          .number()
          .meta({ description: 'The close value for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest value for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest value for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open value for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type IndicesTickerResults = z.infer<typeof IndicesTickerResultsSchema>

export const LocalesSchema = z.object({
  results: z
    .array(
      z.object({
        locale: z.string().meta({ description: 'An abbreviated country name.' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the country.' }).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Locales = z.infer<typeof LocalesSchema>

export const LowSchema = z
  .number()
  .meta({ description: 'The lowest price for the symbol in the given time period.' })

export type Low = z.infer<typeof LowSchema>

export const LowIndicesSchema = z
  .number()
  .meta({ description: 'The lowest value for the symbol in the given time period.' })

export type LowIndices = z.infer<typeof LowIndicesSchema>

export const MapSchema = z
  .object({
    key: z
      .object({
        name: z
          .string()
          .meta({ description: 'The descriptive name of this results key' })
          .exactOptional(),
        type: z
          .enum(['string', 'int', 'int64', 'float64'])
          .meta({ description: 'The data type of this results key' })
          .exactOptional(),
      })
      .meta({ description: 'A dynamic key from the results set' })
      .exactOptional(),
  })
  .meta({
    description:
      'A mapping of the keys returned in the results to their descriptive name and data types.',
  })

export type Map = z.infer<typeof MapSchema>

export const MarketHolidaySchema = z
  .array(
    z.object({
      close: z.iso
        .datetime({ offset: true })
        .meta({ description: "The market close time on the holiday (if it's not closed)." })
        .exactOptional(),
      date: z.iso.date().meta({ description: 'The date of the holiday.' }),
      exchange: z.string().meta({ description: 'Which market the record is for.' }),
      name: z.string().meta({ description: 'The name of the holiday.' }),
      open: z.iso
        .datetime({ offset: true })
        .meta({ description: "The market open time on the holiday (if it's not closed)." })
        .exactOptional(),
      status: z.string().meta({ description: 'The status of the market on the holiday.' }),
    }),
  )
  .meta({ description: 'An array of upcoming market holidays and their corresponding dates.' })

export type MarketHoliday = z.infer<typeof MarketHolidaySchema>

export const MarketStatusSchema = z.object({
  afterHours: z
    .boolean()
    .meta({ description: 'Whether or not the market is in post-market hours.' })
    .exactOptional(),
  currencies: z
    .object({
      crypto: z.string().meta({ description: 'The status of the crypto market.' }).exactOptional(),
      fx: z.string().meta({ description: 'The status of the forex market.' }).exactOptional(),
    })
    .exactOptional(),
  earlyHours: z
    .boolean()
    .meta({ description: 'Whether or not the market is in pre-market hours.' })
    .exactOptional(),
  exchanges: z
    .object({
      nasdaq: z.string().meta({ description: 'The status of the Nasdaq market.' }).exactOptional(),
      nyse: z.string().meta({ description: 'The status of the NYSE market.' }).exactOptional(),
      otc: z.string().meta({ description: 'The status of the OTC market.' }).exactOptional(),
    })
    .exactOptional(),
  market: z.string().meta({ description: 'The status of the market as a whole.' }).exactOptional(),
  serverTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The current time of the server.' })
    .exactOptional(),
})

export type MarketStatus = z.infer<typeof MarketStatusSchema>

export const MarketsSchema = z.object({
  results: z
    .array(
      z.object({
        desc: z.string().meta({ description: 'A description of the market.' }).exactOptional(),
        market: z.string().meta({ description: 'The name of the market.' }).exactOptional(),
      }),
    )
    .meta({ description: 'A list of supported markets.' })
    .exactOptional(),
})

export type Markets = z.infer<typeof MarketsSchema>

export const MsLatencySchema = z
  .int()
  .meta({ description: 'The milliseconds of latency for the query results.' })

export type MsLatency = z.infer<typeof MsLatencySchema>

export const NewsSchema = z.array(
  z.object({
    image: z
      .string()
      .meta({ description: 'A URL of the image for the news article, if found.' })
      .exactOptional(),
    keywords: z
      .array(z.string().meta({ description: 'Common keywords of the news article.' }))
      .meta({ description: 'A list of common keywords related to the news article.' })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'The publication source of the article.' })
      .exactOptional(),
    summary: z.string().meta({ description: 'A summary of the news article.' }).exactOptional(),
    symbols: z
      .array(
        z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
      )
      .meta({ description: 'A list of ticker symbols relating to the article.' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the news article.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the news article.' }).exactOptional(),
    url: z
      .string()
      .meta({ description: 'A direct link to the news article from its source publication.' })
      .exactOptional(),
  }),
)

export type News = z.infer<typeof NewsSchema>

export const NumberOfItemsSchema = z
  .int()
  .meta({ description: 'The number of transactions in the aggregate window.' })

export type NumberOfItems = z.infer<typeof NumberOfItemsSchema>

export const OTCSchema = z
  .boolean()
  .meta({
    description:
      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  })

export type OTC = z.infer<typeof OTCSchema>

export const OpenSchema = z
  .number()
  .meta({ description: 'The open price for the symbol in the given time period.' })

export type Open = z.infer<typeof OpenSchema>

export const OpenIndicesSchema = z
  .number()
  .meta({ description: 'The open value for the symbol in the given time period.' })

export type OpenIndices = z.infer<typeof OpenIndicesSchema>

export const PaginationHooksBaseSchema = z.object({
  next_url: z
    .string()
    .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
    .exactOptional(),
})

export type PaginationHooksBase = z.infer<typeof PaginationHooksBaseSchema>

export const PreviousCloseResultsSchema = z.object({
  results: z
    .array(
      z.object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type PreviousCloseResults = z.infer<typeof PreviousCloseResultsSchema>

export const PriceSchema = z
  .number()
  .meta({
    description:
      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
  })

export type Price = z.infer<typeof PriceSchema>

export const QueryCountSchema = z
  .int()
  .meta({ description: 'The number of aggregates (minute or day) used to generate the response.' })

export type QueryCount = z.infer<typeof QueryCountSchema>

export const RatingSectionSchema = z.object({
  current: z.number().meta({ description: 'Analyst Rating at current month', examples: [0] }),
  month1: z
    .number()
    .meta({ description: 'Analyst Ratings at 1 month in the future', examples: [1] }),
  month2: z
    .number()
    .meta({ description: 'Analyst Ratings at 2 month in the future', examples: [3] }),
  month3: z
    .number()
    .meta({ description: 'Analyst Ratings at 3 month in the future', examples: [4] }),
  month4: z
    .number()
    .meta({ description: 'Analyst Ratings at 4 month in the future', examples: [3] })
    .exactOptional(),
  month5: z
    .number()
    .meta({ description: 'Analyst Ratings at 5 month in the future', examples: [2] })
    .exactOptional(),
})

export type RatingSection = z.infer<typeof RatingSectionSchema>

export const RequestIDSchema = z
  .string()
  .meta({ description: 'A request id assigned by the server.' })

export type RequestID = z.infer<typeof RequestIDSchema>

export const RequestIdBaseSchema = z.object({
  request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
})

export type RequestIdBase = z.infer<typeof RequestIdBaseSchema>

export const SequenceNumberSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
  })

export type SequenceNumber = z.infer<typeof SequenceNumberSchema>

export const SizeSchema = z
  .number()
  .meta({ description: 'The size of a trade (also known as volume).\n' })

export type Size = z.infer<typeof SizeSchema>

export const SnapshotMinOHLCVSchema = z.object({
  c: z
    .number()
    .meta({ description: 'The close price for the symbol in the given time period.' })
    .exactOptional(),
  h: z
    .number()
    .meta({ description: 'The highest price for the symbol in the given time period.' })
    .exactOptional(),
  l: z
    .number()
    .meta({ description: 'The lowest price for the symbol in the given time period.' })
    .exactOptional(),
  n: z
    .int()
    .meta({ description: 'The number of transactions in the aggregate window.' })
    .exactOptional(),
  o: z
    .number()
    .meta({ description: 'The open price for the symbol in the given time period.' })
    .exactOptional(),
  t: z
    .int()
    .meta({ description: 'The Unix millisecond timestamp for the start of the aggregate window.' })
    .exactOptional(),
  v: z
    .number()
    .meta({ description: 'The trading volume of the symbol in the given time period.' })
    .exactOptional(),
})

export type SnapshotMinOHLCV = z.infer<typeof SnapshotMinOHLCVSchema>

export const SnapshotOHLCVSchema = z.object({
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
})

export type SnapshotOHLCV = z.infer<typeof SnapshotOHLCVSchema>

export const SnapshotOHLCVVWSchema = z.object({
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
  vw: z.number().meta({ description: 'The volume weighted average price.' }),
})

export type SnapshotOHLCVVW = z.infer<typeof SnapshotOHLCVVWSchema>

export const SnapshotOHLCVVWOtcSchema = z.object({
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  dv: z
    .string()
    .meta({ description: 'The volume including fractional shares, respresented as a string.' })
    .exactOptional(),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  otc: z
    .boolean()
    .meta({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    })
    .exactOptional(),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
  vw: z.number().meta({ description: 'The volume weighted average price.' }),
})

export type SnapshotOHLCVVWOtc = z.infer<typeof SnapshotOHLCVVWOtcSchema>

export const StandardBaseSchema = z.intersection(
  z.object({
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
  }),
  z.object({
    count: z
      .int()
      .meta({ description: 'The total number of results for this request.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
)

export type StandardBase = z.infer<typeof StandardBaseSchema>

export const StatusSchema = z
  .string()
  .meta({ description: "The status of this request's response." })

export type Status = z.infer<typeof StatusSchema>

export const StatusBaseSchema = z.object({
  status: z.string().meta({ description: "The status of this request's response." }),
})

export type StatusBase = z.infer<typeof StatusBaseSchema>

export const StatusCountBaseSchema = z.object({
  count: z
    .int()
    .meta({ description: 'The total number of results for this request.' })
    .exactOptional(),
  status: z.string().meta({ description: "The status of this request's response." }),
})

export type StatusCountBase = z.infer<typeof StatusCountBaseSchema>

export const StockSymbolSchema = z
  .string()
  .meta({ description: 'The exchange symbol that this item is traded under.' })

export type StockSymbol = z.infer<typeof StockSymbolSchema>

export const StocksGroupedResultsSchema = z.object({
  results: z
    .array(
      z.object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        otc: z
          .boolean()
          .meta({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          })
          .exactOptional(),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the end of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type StocksGroupedResults = z.infer<typeof StocksGroupedResultsSchema>

export const StocksOpenCloseSchema = z.object({
  afterHours: z
    .number()
    .meta({ description: 'The close price of the ticker symbol in after hours trading.' })
    .exactOptional(),
  close: z
    .number()
    .meta({ description: 'The close price for the symbol in the given time period.' }),
  from: z.iso.date().meta({ description: 'The requested date.' }),
  high: z
    .number()
    .meta({ description: 'The highest price for the symbol in the given time period.' }),
  low: z
    .number()
    .meta({ description: 'The lowest price for the symbol in the given time period.' }),
  open: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  otc: z
    .boolean()
    .meta({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    })
    .exactOptional(),
  preMarket: z
    .number()
    .meta({ description: 'The open price of the ticker symbol in pre-market trading.' })
    .exactOptional(),
  status: z.string().meta({ description: "The status of this request's response." }),
  symbol: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
  volume: z
    .number()
    .meta({ description: 'The trading volume of the symbol in the given time period.' }),
})

export type StocksOpenClose = z.infer<typeof StocksOpenCloseSchema>

export const StocksSnapshotLastQuoteSchema = z.object({
  P: z.number().meta({ description: 'The ask price.' }),
  S: z.int().meta({ description: 'The ask size in lots.' }),
  p: z.number().meta({ description: 'The bid price.' }),
  s: z.int().meta({ description: 'The bid size in lots.' }),
  t: z
    .int()
    .meta({
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
})

export type StocksSnapshotLastQuote = z.infer<typeof StocksSnapshotLastQuoteSchema>

export const StocksSnapshotMinuteSchema = z.object({
  av: z.int().meta({ description: 'The accumulated volume.' }),
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  dav: z
    .string()
    .meta({
      description: 'The accumulated volume including fractional shares, respresented as a string.',
    }),
  dv: z
    .string()
    .meta({ description: 'The volume including fractional shares, respresented as a string.' })
    .exactOptional(),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  t: z
    .int()
    .meta({ description: 'The Unix millisecond timestamp for the start of the aggregate window.' }),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
  vw: z.number().meta({ description: 'The volume weighted average price.' }),
})

export type StocksSnapshotMinute = z.infer<typeof StocksSnapshotMinuteSchema>

export const StocksSnapshotMinuteOTCSchema = z.object({
  av: z.int().meta({ description: 'The accumulated volume.' }),
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  dav: z
    .string()
    .meta({
      description: 'The accumulated volume including fractional shares, respresented as a string.',
    }),
  dv: z
    .string()
    .meta({ description: 'The volume including fractional shares, respresented as a string.' })
    .exactOptional(),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  otc: z
    .boolean()
    .meta({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    })
    .exactOptional(),
  t: z
    .int()
    .meta({ description: 'The Unix millisecond timestamp for the start of the aggregate window.' }),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
  vw: z.number().meta({ description: 'The volume weighted average price.' }),
})

export type StocksSnapshotMinuteOTC = z.infer<typeof StocksSnapshotMinuteOTCSchema>

export const StocksSnapshotPrevDaySchema = z.object({
  c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
  h: z.number().meta({ description: 'The highest price for the symbol in the given time period.' }),
  l: z.number().meta({ description: 'The lowest price for the symbol in the given time period.' }),
  o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
  otc: z
    .boolean()
    .meta({
      description:
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
    })
    .exactOptional(),
  v: z.number().meta({ description: 'The trading volume of the symbol in the given time period.' }),
  vw: z.number().meta({ description: 'The volume weighted average price.' }),
})

export type StocksSnapshotPrevDay = z.infer<typeof StocksSnapshotPrevDaySchema>

export const StocksSnapshotTickerSchema = z.object({
  ticker: z
    .object({
      day: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          dv: z
            .string()
            .meta({
              description: 'The volume including fractional shares, respresented as a string.',
            })
            .exactOptional(),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          otc: z
            .boolean()
            .meta({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            })
            .exactOptional(),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          vw: z.number().meta({ description: 'The volume weighted average price.' }),
        })
        .meta({ description: 'The most recent daily bar for this ticker.' })
        .exactOptional(),
      fmv: z
        .number()
        .meta({
          description:
            'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
        })
        .exactOptional(),
      lastQuote: z
        .object({
          P: z.number().meta({ description: 'The ask price.' }),
          S: z.int().meta({ description: 'The ask size in lots.' }),
          p: z.number().meta({ description: 'The bid price.' }),
          s: z.int().meta({ description: 'The bid size in lots.' }),
          t: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
        })
        .meta({
          description:
            'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
        })
        .exactOptional(),
      lastTrade: z
        .object({
          c: z
            .array(z.int().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            }),
          ds: z
            .string()
            .meta({
              description:
                'The size of the trade including fractional shares, respresented as a string.',
            }),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
          s: z.int().meta({ description: 'The size (volume) of the trade.' }),
          t: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
        })
        .meta({
          description:
            'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
        })
        .exactOptional(),
      min: z
        .object({
          av: z.int().meta({ description: 'The accumulated volume.' }),
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          dav: z
            .string()
            .meta({
              description:
                'The accumulated volume including fractional shares, respresented as a string.',
            }),
          dv: z
            .string()
            .meta({
              description: 'The volume including fractional shares, respresented as a string.',
            })
            .exactOptional(),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          otc: z
            .boolean()
            .meta({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            })
            .exactOptional(),
          t: z
            .int()
            .meta({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          vw: z.number().meta({ description: 'The volume weighted average price.' }),
        })
        .meta({ description: 'The most recent minute bar for this ticker.' })
        .exactOptional(),
      prevDay: z
        .object({
          c: z
            .number()
            .meta({ description: 'The close price for the symbol in the given time period.' }),
          h: z
            .number()
            .meta({ description: 'The highest price for the symbol in the given time period.' }),
          l: z
            .number()
            .meta({ description: 'The lowest price for the symbol in the given time period.' }),
          o: z
            .number()
            .meta({ description: 'The open price for the symbol in the given time period.' }),
          otc: z
            .boolean()
            .meta({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            })
            .exactOptional(),
          v: z
            .number()
            .meta({ description: 'The trading volume of the symbol in the given time period.' }),
          vw: z.number().meta({ description: 'The volume weighted average price.' }),
        })
        .meta({ description: "The previous day's bar for this ticker." })
        .exactOptional(),
      ticker: z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
      todaysChange: z
        .number()
        .meta({ description: 'The value of the change from the previous day.' })
        .exactOptional(),
      todaysChangePerc: z
        .number()
        .meta({ description: 'The percentage change since the previous day.' })
        .exactOptional(),
      updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
    })
    .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
    .exactOptional(),
})

export type StocksSnapshotTicker = z.infer<typeof StocksSnapshotTickerSchema>

export const StocksSnapshotTickersSchema = z.object({
  tickers: z
    .array(
      z.object({
        day: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            dv: z
              .string()
              .meta({
                description: 'The volume including fractional shares, respresented as a string.',
              })
              .exactOptional(),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            otc: z
              .boolean()
              .meta({
                description:
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              })
              .exactOptional(),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z.number().meta({ description: 'The volume weighted average price.' }),
          })
          .meta({ description: 'The most recent daily bar for this ticker.' })
          .exactOptional(),
        fmv: z
          .number()
          .meta({
            description:
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          })
          .exactOptional(),
        lastQuote: z
          .object({
            P: z.number().meta({ description: 'The ask price.' }),
            S: z.int().meta({ description: 'The ask size in lots.' }),
            p: z.number().meta({ description: 'The bid price.' }),
            s: z.int().meta({ description: 'The bid size in lots.' }),
            t: z
              .int()
              .meta({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
          })
          .meta({
            description:
              'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
          })
          .exactOptional(),
        lastTrade: z
          .object({
            c: z
              .array(z.int().meta({ description: 'The condition code.' }))
              .meta({
                description:
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              }),
            ds: z
              .string()
              .meta({
                description:
                  'The size of the trade including fractional shares, respresented as a string.',
              }),
            i: z
              .string()
              .meta({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
            p: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
            s: z.int().meta({ description: 'The size (volume) of the trade.' }),
            t: z
              .int()
              .meta({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              }),
            x: z
              .int()
              .meta({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
          })
          .meta({
            description:
              'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
          })
          .exactOptional(),
        min: z
          .object({
            av: z.int().meta({ description: 'The accumulated volume.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            dav: z
              .string()
              .meta({
                description:
                  'The accumulated volume including fractional shares, respresented as a string.',
              }),
            dv: z
              .string()
              .meta({
                description: 'The volume including fractional shares, respresented as a string.',
              })
              .exactOptional(),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            otc: z
              .boolean()
              .meta({
                description:
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              })
              .exactOptional(),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z.number().meta({ description: 'The volume weighted average price.' }),
          })
          .meta({ description: 'The most recent minute bar for this ticker.' })
          .exactOptional(),
        prevDay: z
          .object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            otc: z
              .boolean()
              .meta({
                description:
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              })
              .exactOptional(),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z.number().meta({ description: 'The volume weighted average price.' }),
          })
          .meta({ description: "The previous day's bar for this ticker." })
          .exactOptional(),
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
        todaysChange: z
          .number()
          .meta({ description: 'The value of the change from the previous day.' })
          .exactOptional(),
        todaysChangePerc: z
          .number()
          .meta({ description: 'The percentage change since the previous day.' })
          .exactOptional(),
        updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of snapshot data for the specified tickers.' })
    .exactOptional(),
})

export type StocksSnapshotTickers = z.infer<typeof StocksSnapshotTickersSchema>

export const StocksTickerResultsOTCSchema = z.object({
  results: z
    .array(
      z.object({
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        otc: z
          .boolean()
          .meta({
            description:
              'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
          })
          .exactOptional(),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type StocksTickerResultsOTC = z.infer<typeof StocksTickerResultsOTCSchema>

export const StocksV2BaseSchema = z.object({
  T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
  f: z
    .int()
    .meta({
      description:
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    }),
  q: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
    }),
  t: z
    .int()
    .meta({
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
  y: z
    .int()
    .meta({
      description:
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    }),
})

export type StocksV2Base = z.infer<typeof StocksV2BaseSchema>

export const StocksV2NBBOSchema = z.intersection(
  z.object({
    T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
    f: z
      .int()
      .meta({
        description:
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
      }),
    q: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      }),
    t: z
      .int()
      .meta({
        description:
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      }),
    y: z
      .int()
      .meta({
        description:
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
      }),
  }),
  z.object({
    P: z.number().meta({ description: 'The ask price.' }),
    S: z
      .int()
      .meta({
        description:
          'The ask size. This represents the number of shares sellers are offering at the given ask price.',
      }),
    X: z
      .int()
      .meta({
        description:
          'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
    c: z
      .array(z.int().meta({ description: 'The condition code.' }))
      .meta({
        description:
          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
      }),
    i: z
      .array(z.int().meta({ description: 'The indicator code.\n' }))
      .meta({
        description:
          'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
      }),
    p: z.number().meta({ description: 'The bid price.' }),
    s: z
      .int()
      .meta({
        description:
          'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
      }),
    x: z
      .int()
      .meta({
        description:
          'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
    z: z
      .int()
      .meta({
        description:
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      }),
  }),
)

export type StocksV2NBBO = z.infer<typeof StocksV2NBBOSchema>

export const StocksV2NBBOsSchema = z.object({
  results: z
    .array(
      z.intersection(
        z.object({
          T: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          f: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            }),
          q: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            }),
          t: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
          y: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
        }),
        z.object({
          P: z.number().meta({ description: 'The ask price.' }),
          S: z
            .int()
            .meta({
              description:
                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            }),
          X: z
            .int()
            .meta({
              description:
                'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          c: z
            .array(z.int().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            }),
          i: z
            .array(z.int().meta({ description: 'The indicator code.\n' }))
            .meta({
              description:
                'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
            }),
          p: z.number().meta({ description: 'The bid price.' }),
          s: z
            .int()
            .meta({
              description:
                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          z: z
            .int()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
            }),
        }),
      ),
    )
    .exactOptional(),
})

export type StocksV2NBBOs = z.infer<typeof StocksV2NBBOsSchema>

export const StocksV2TradeSchema = z.intersection(
  z.object({
    T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
    f: z
      .int()
      .meta({
        description:
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
      }),
    q: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      }),
    t: z
      .int()
      .meta({
        description:
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      }),
    y: z
      .int()
      .meta({
        description:
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
      }),
  }),
  z.object({
    c: z
      .array(z.int().meta({ description: 'The condition code.' }))
      .meta({
        description:
          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
      }),
    e: z.int().meta({ description: 'The trade correction indicator.\n' }),
    i: z
      .string()
      .meta({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
    p: z
      .number()
      .meta({
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
    r: z
      .int()
      .meta({
        description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
      }),
    s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
    x: z
      .int()
      .meta({
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
    z: z
      .int()
      .meta({
        description:
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      }),
  }),
)

export type StocksV2Trade = z.infer<typeof StocksV2TradeSchema>

export const StocksV2TradesSchema = z.object({
  results: z
    .array(
      z.intersection(
        z.object({
          T: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          f: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            }),
          q: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            }),
          t: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
          y: z
            .int()
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
        }),
        z.object({
          c: z
            .array(z.int().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            }),
          e: z.int().meta({ description: 'The trade correction indicator.\n' }),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
          r: z
            .int()
            .meta({
              description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
            }),
          s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
          x: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          z: z
            .int()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
            }),
        }),
      ),
    )
    .exactOptional(),
})

export type StocksV2Trades = z.infer<typeof StocksV2TradesSchema>

export const SymbolPairSchema = z
  .string()
  .meta({ description: 'The symbol pair that was evaluated from the request.' })

export type SymbolPair = z.infer<typeof SymbolPairSchema>

export const TapeSchema = z
  .int()
  .meta({
    description:
      'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
  })

export type Tape = z.infer<typeof TapeSchema>

export const TickerBaseSchema = z.object({
  ticker: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
})

export type TickerBase = z.infer<typeof TickerBaseSchema>

export const TickerResultsSchema = z.object({
  results: z
    .array(
      z.object({
        c: z
          .number()
          .meta({ description: 'The close price for the symbol in the given time period.' }),
        h: z
          .number()
          .meta({ description: 'The highest price for the symbol in the given time period.' }),
        l: z
          .number()
          .meta({ description: 'The lowest price for the symbol in the given time period.' }),
        n: z
          .int()
          .meta({ description: 'The number of transactions in the aggregate window.' })
          .exactOptional(),
        o: z
          .number()
          .meta({ description: 'The open price for the symbol in the given time period.' }),
        t: z
          .int()
          .meta({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        v: z
          .number()
          .meta({ description: 'The trading volume of the symbol in the given time period.' }),
        vw: z.number().meta({ description: 'The volume weighted average price.' }).exactOptional(),
      }),
    )
    .meta({ description: 'An array of results containing the requested data.' })
    .exactOptional(),
})

export type TickerResults = z.infer<typeof TickerResultsSchema>

export const TickerSymbolSchema = z
  .string()
  .meta({ description: 'The exchange symbol that this item is traded under.' })

export type TickerSymbol = z.infer<typeof TickerSymbolSchema>

export const TimestampSchema = z
  .int()
  .meta({ description: 'The Unix millisecond timestamp for the start of the aggregate window.' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampExchangeSchema = z
  .int()
  .meta({
    description:
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  })

export type TimestampExchange = z.infer<typeof TimestampExchangeSchema>

export const TimestampSIPSchema = z
  .int()
  .meta({
    description:
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  })

export type TimestampSIP = z.infer<typeof TimestampSIPSchema>

export const TimestampTRFSchema = z
  .int()
  .meta({
    description:
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  })

export type TimestampTRF = z.infer<typeof TimestampTRFSchema>

export const TodaysChangeSchema = z
  .number()
  .meta({ description: 'The value of the change from the previous day.' })

export type TodaysChange = z.infer<typeof TodaysChangeSchema>

export const TodaysChangePercSchema = z
  .number()
  .meta({ description: 'The percentage change since the previous day.' })

export type TodaysChangePerc = z.infer<typeof TodaysChangePercSchema>

export const TradeDetailsMapItemSchema = z.object({
  name: z.string().meta({ description: 'Name of the trade detail item' }).exactOptional(),
  type: z.string().meta({ description: 'Actual type of the trade detail item' }).exactOptional(),
})

export type TradeDetailsMapItem = z.infer<typeof TradeDetailsMapItemSchema>

export const TradeExchangeSchema = z
  .int()
  .meta({ description: 'The exchange that this trade happened on.' })

export type TradeExchange = z.infer<typeof TradeExchangeSchema>

export const TradeIdSchema = z
  .string()
  .meta({
    description:
      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
  })

export type TradeId = z.infer<typeof TradeIdSchema>

export const UpdatedSchema = z.int().meta({ description: 'The last updated timestamp.' })

export type Updated = z.infer<typeof UpdatedSchema>

export const V1LastBaseSchema = z.object({
  request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
  status: z.string().meta({ description: "The status of this request's response." }),
  symbol: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
})

export type V1LastBase = z.infer<typeof V1LastBaseSchema>

export const V2AggsBaseSchema = z.object({
  adjusted: z
    .boolean()
    .meta({ description: 'Whether or not this response was adjusted for splits.' }),
  queryCount: z
    .int()
    .meta({
      description: 'The number of aggregates (minute or day) used to generate the response.',
    }),
  request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
  resultsCount: z.int().meta({ description: 'The total number of results for this request.' }),
  status: z.string().meta({ description: "The status of this request's response." }),
})

export type V2AggsBase = z.infer<typeof V2AggsBaseSchema>

export const V2LastBaseSchema = z.object({
  request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
  status: z.string().meta({ description: "The status of this request's response." }),
})

export type V2LastBase = z.infer<typeof V2LastBaseSchema>

export const V2TicksBaseSchema = z.object({
  db_latency: z
    .int()
    .meta({ description: 'Latency in milliseconds for the query results from the database.' })
    .exactOptional(),
  results_count: z
    .int()
    .meta({ description: 'The total number of results for this request.' })
    .exactOptional(),
  success: z
    .boolean()
    .meta({ description: 'Whether or not this query was executed successfully.' })
    .exactOptional(),
  ticker: z
    .string()
    .meta({ description: 'The exchange symbol that this item is traded under.' })
    .exactOptional(),
})

export type V2TicksBase = z.infer<typeof V2TicksBaseSchema>

export const VolumeSchema = z
  .number()
  .meta({ description: 'The trading volume of the symbol in the given time period.' })

export type Volume = z.infer<typeof VolumeSchema>

export const VolumeWeightSchema = z
  .number()
  .meta({ description: 'The volume weighted average price.' })

export type VolumeWeight = z.infer<typeof VolumeWeightSchema>

export const AggregateAdjustedParamsSchema = z.stringbool()
export const AggregateDateParamsSchema = z.string()
export const AggregateLimitMax50000ParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const AggregateMultiplierParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const AggregateSortParamsSchema = z.enum(['asc', 'desc'])
export const AggregateTimeFromParamsSchema = z.string()
export const AggregateTimeToParamsSchema = z.string()
export const AggregateTimespanParamsSchema = z.enum([
  'second',
  'minute',
  'hour',
  'day',
  'week',
  'month',
  'quarter',
  'year',
])
export const CryptoTickerPathParamParamsSchema = z.string()
export const CryptoTickersQueryParamParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const ForexTickerPathParamParamsSchema = z.string()
export const ForexTickersQueryParamParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const GeneralTickerPathParamParamsSchema = z.string()
export const IncludeOTCParamsSchema = z.stringbool()
export const IndicesAggregateTimeFromParamsSchema = z.string()
export const IndicesAggregateTimeToParamsSchema = z.string()
export const IndicesTickerPathParamParamsSchema = z.string()
export const LimitMax10000ParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LimitMax50000ParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LimitNoMaxParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const OptionsTickerPathParamParamsSchema = z.string()
export const ReverseOrderParamsSchema = z.stringbool()
export const SnapshotDirectionParamsSchema = z.enum(['gainers', 'losers'])
export const StocksTickerPathParamParamsSchema = z.string()
export const TickersQueryParamParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' }

export const ConflictResponse = { description: 'Parameter is invalid or incorrect.' }
export const DefaultErrorResponse = { description: 'Unexpected error' }
export const NotFoundResponse = { description: 'The specified resource was not found' }
export const UnauthorizedResponse = {
  description: 'Unauthorized - Check our API Key and account status',
}

export const getBenzingaV1AnalystInsightsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    'last_updated.gt': z.string().exactOptional(),
    'last_updated.gte': z.string().exactOptional(),
    'last_updated.lt': z.string().exactOptional(),
    'last_updated.lte': z.string().exactOptional(),
    firm: z.string().exactOptional(),
    'firm.any_of': z.string().exactOptional(),
    'firm.gt': z.string().exactOptional(),
    'firm.gte': z.string().exactOptional(),
    'firm.lt': z.string().exactOptional(),
    'firm.lte': z.string().exactOptional(),
    rating_action: z.string().exactOptional(),
    'rating_action.any_of': z.string().exactOptional(),
    'rating_action.gt': z.string().exactOptional(),
    'rating_action.gte': z.string().exactOptional(),
    'rating_action.lt': z.string().exactOptional(),
    'rating_action.lte': z.string().exactOptional(),
    benzinga_firm_id: z.string().exactOptional(),
    'benzinga_firm_id.any_of': z.string().exactOptional(),
    'benzinga_firm_id.gt': z.string().exactOptional(),
    'benzinga_firm_id.gte': z.string().exactOptional(),
    'benzinga_firm_id.lt': z.string().exactOptional(),
    'benzinga_firm_id.lte': z.string().exactOptional(),
    benzinga_rating_id: z.string().exactOptional(),
    'benzinga_rating_id.any_of': z.string().exactOptional(),
    'benzinga_rating_id.gt': z.string().exactOptional(),
    'benzinga_rating_id.gte': z.string().exactOptional(),
    'benzinga_rating_id.lt': z.string().exactOptional(),
    'benzinga_rating_id.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('last_updated.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          benzinga_firm_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for the firm record.' })
            .exactOptional(),
          benzinga_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for this record.' })
            .exactOptional(),
          benzinga_rating_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for the rating record.' })
            .exactOptional(),
          company_name: z
            .string()
            .meta({ description: 'The name of the company being rated.' })
            .exactOptional(),
          date: z
            .string()
            .meta({
              description:
                'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
            })
            .exactOptional(),
          firm: z
            .string()
            .meta({
              description: 'The name of the research firm or investment bank issuing the rating.',
            })
            .exactOptional(),
          insight: z
            .string()
            .meta({
              description:
                'Narrative commentary or reasoning provided by the analyst or firm to explain the rating or price target.',
            })
            .exactOptional(),
          last_updated: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
            })
            .exactOptional(),
          price_target: z
            .number()
            .meta({ description: 'The current price target set by the analyst.' })
            .exactOptional(),
          rating: z
            .string()
            .meta({ description: 'The current rating set by the analyst.' })
            .exactOptional(),
          rating_action: z
            .string()
            .meta({
              description:
                "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The stock symbol of the company being rated.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV1AnalystsHandler = defineHandler({
  query: z.object({
    benzinga_id: z.string().exactOptional(),
    'benzinga_id.any_of': z.string().exactOptional(),
    'benzinga_id.gt': z.string().exactOptional(),
    'benzinga_id.gte': z.string().exactOptional(),
    'benzinga_id.lt': z.string().exactOptional(),
    'benzinga_id.lte': z.string().exactOptional(),
    benzinga_firm_id: z.string().exactOptional(),
    'benzinga_firm_id.any_of': z.string().exactOptional(),
    'benzinga_firm_id.gt': z.string().exactOptional(),
    'benzinga_firm_id.gte': z.string().exactOptional(),
    'benzinga_firm_id.lt': z.string().exactOptional(),
    'benzinga_firm_id.lte': z.string().exactOptional(),
    firm_name: z.string().exactOptional(),
    'firm_name.any_of': z.string().exactOptional(),
    'firm_name.gt': z.string().exactOptional(),
    'firm_name.gte': z.string().exactOptional(),
    'firm_name.lt': z.string().exactOptional(),
    'firm_name.lte': z.string().exactOptional(),
    full_name: z.string().exactOptional(),
    'full_name.any_of': z.string().exactOptional(),
    'full_name.gt': z.string().exactOptional(),
    'full_name.gte': z.string().exactOptional(),
    'full_name.lt': z.string().exactOptional(),
    'full_name.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('full_name.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          benzinga_firm_id: z
            .string()
            .meta({
              description:
                'The unique identifier assigned by Benzinga to the research firm or investment bank.',
            })
            .exactOptional(),
          benzinga_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for this record.' })
            .exactOptional(),
          firm_name: z
            .string()
            .meta({
              description: 'The name of the research firm or investment bank issuing the ratings.',
            })
            .exactOptional(),
          full_name: z
            .string()
            .meta({ description: 'The full name of the analyst associated with the ratings.' })
            .exactOptional(),
          last_updated: z
            .string()
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the analyst record was last updated in the system.',
            })
            .exactOptional(),
          overall_avg_return: z
            .number()
            .meta({
              description:
                'The average percent price difference per rating since the date of recommendation.',
            })
            .exactOptional(),
          overall_avg_return_percentile: z
            .number()
            .meta({
              description:
                "The analyst's percentile rank based on average return, relative to other analysts.",
            })
            .exactOptional(),
          overall_success_rate: z
            .number()
            .meta({
              description: 'The percentage of gain/loss ratings that resulted in a gain overall.',
            })
            .exactOptional(),
          smart_score: z
            .number()
            .meta({
              description:
                'A weighted average of the total_ratings_percentile, overall_avg_return_percentile, and overall_success_rate.',
            })
            .exactOptional(),
          total_ratings: z
            .number()
            .meta({
              description:
                'The total number of ratings issued by the analyst included in the performance calculation.',
            })
            .exactOptional(),
          total_ratings_percentile: z
            .number()
            .meta({
              description:
                "The analyst's percentile rank based on the total number of ratings issued, relative to other analysts.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV1BullsBearsSayHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    benzinga_id: z.string().exactOptional(),
    'benzinga_id.any_of': z.string().exactOptional(),
    'benzinga_id.gt': z.string().exactOptional(),
    'benzinga_id.gte': z.string().exactOptional(),
    'benzinga_id.lt': z.string().exactOptional(),
    'benzinga_id.lte': z.string().exactOptional(),
    last_updated: z.string().exactOptional(),
    'last_updated.gt': z.string().exactOptional(),
    'last_updated.gte': z.string().exactOptional(),
    'last_updated.lt': z.string().exactOptional(),
    'last_updated.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('ticker.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          bear_case: z
            .string()
            .meta({
              description:
                'A concise summary of the bearish investment thesis, highlighting potential risks, challenges, and reasons why the stock could decline in value.',
            })
            .exactOptional(),
          benzinga_id: z
            .string()
            .meta({
              description: 'The unique identifier used by Benzinga for this bull/bear case record.',
            })
            .exactOptional(),
          bull_case: z
            .string()
            .meta({
              description:
                'A concise summary of the bullish investment thesis, highlighting positive aspects, growth opportunities, and reasons why the stock could appreciate in value.',
            })
            .exactOptional(),
          last_updated: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the bull/bear case was last updated in the system.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({
              description:
                'The stock ticker symbol for the company associated with the bull and bear case summaries.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV1ConsensusRatingsTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          buy_ratings: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: "The count of 'Buy' ratings from contributing analysts." }),
          consensus_price_target: z
            .number()
            .meta({
              description:
                'The average price target across all analysts, rounded to 2 decimal places.',
            })
            .exactOptional(),
          consensus_rating: z
            .string()
            .meta({
              description:
                "The overall rating category determined by the average consensus weight. Possible values: 'strong_buy', 'buy', 'hold', 'sell', 'strong_sell'.",
            })
            .exactOptional(),
          consensus_rating_value: z
            .number()
            .meta({
              description:
                'The numerical average of all consensus weights, rounded to 2 decimal places. Scale ranges from 1 (Strong Sell) to 5 (Strong Buy).',
            })
            .exactOptional(),
          high_price_target: z
            .number()
            .meta({ description: 'The highest price target among all contributing analysts.' })
            .exactOptional(),
          hold_ratings: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: "The count of 'Hold' ratings from contributing analysts." }),
          low_price_target: z
            .number()
            .meta({ description: 'The lowest price target among all contributing analysts.' })
            .exactOptional(),
          price_target_contributors: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of unique analysts contributing price targets.' }),
          ratings_contributors: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of unique analysts contributing to the overall ratings consensus.',
            }),
          sell_ratings: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: "The count of 'Sell' ratings from contributing analysts." }),
          strong_buy_ratings: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: "The count of 'Strong Buy' ratings from contributing analysts." }),
          strong_sell_ratings: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: "The count of 'Strong Sell' ratings from contributing analysts.",
            }),
          ticker: z.string().meta({ description: 'The requested ticker.' }).exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV1EarningsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.any_of': z.string().exactOptional(),
    'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    last_updated: z.string().exactOptional(),
    'last_updated.any_of': z.string().exactOptional(),
    'last_updated.gt': z.string().exactOptional(),
    'last_updated.gte': z.string().exactOptional(),
    'last_updated.lt': z.string().exactOptional(),
    'last_updated.lte': z.string().exactOptional(),
    date_status: z.string().exactOptional(),
    'date_status.any_of': z.string().exactOptional(),
    'date_status.gt': z.string().exactOptional(),
    'date_status.gte': z.string().exactOptional(),
    'date_status.lt': z.string().exactOptional(),
    'date_status.lte': z.string().exactOptional(),
    eps_surprise_percent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'eps_surprise_percent.any_of': z.string().exactOptional(),
    'eps_surprise_percent.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'eps_surprise_percent.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'eps_surprise_percent.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'eps_surprise_percent.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    revenue_surprise_percent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'revenue_surprise_percent.any_of': z.string().exactOptional(),
    'revenue_surprise_percent.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'revenue_surprise_percent.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'revenue_surprise_percent.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'revenue_surprise_percent.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.any_of': z.string().exactOptional(),
    'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fiscal_period: z.string().exactOptional(),
    'fiscal_period.any_of': z.string().exactOptional(),
    'fiscal_period.gt': z.string().exactOptional(),
    'fiscal_period.gte': z.string().exactOptional(),
    'fiscal_period.lt': z.string().exactOptional(),
    'fiscal_period.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('last_updated.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          actual_eps: z
            .number()
            .meta({
              description:
                'The actual earnings per share (EPS) reported by the company for the given period.',
            })
            .exactOptional(),
          actual_revenue: z
            .number()
            .meta({
              description:
                'The actual revenue reported by the company for the given fiscal period.',
            })
            .exactOptional(),
          benzinga_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for this record.' })
            .exactOptional(),
          company_name: z
            .string()
            .meta({ description: 'The name of the company releasing earnings.' })
            .exactOptional(),
          currency: z
            .string()
            .meta({
              description:
                'The ISO 4217 currency code indicating the denomination in which the figures are reported.',
            })
            .exactOptional(),
          date: z
            .string()
            .meta({
              description:
                'The calendar date (formatted as YYYY-MM-DD) when the earnings are scheduled or were reported.',
            })
            .exactOptional(),
          date_status: z
            .string()
            .meta({
              description:
                'Indicates whether the date of the earnings report has been confirmed. Possible values include: projected, confirmed.',
            })
            .exactOptional(),
          eps_method: z
            .string()
            .meta({
              description:
                'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
            })
            .exactOptional(),
          eps_surprise: z
            .number()
            .meta({ description: 'The difference between the actual and estimated EPS.' })
            .exactOptional(),
          eps_surprise_percent: z
            .number()
            .meta({
              description:
                'The EPS surprise relative to the estimate, as a decimal fraction (0.75 = 75%), calculated as eps_surprise divided by the absolute value of estimated_eps. Positive is a beat and negative a miss, even when the estimate is negative. When the estimate is 0 the value is 1 or -1, and estimates near 0 give very large values.',
            })
            .exactOptional(),
          estimated_eps: z
            .number()
            .meta({
              description:
                'The analyst consensus estimate for earnings per share (EPS) for the given period.',
            })
            .exactOptional(),
          estimated_revenue: z
            .number()
            .meta({
              description:
                "The analyst consensus estimate for the company's revenue in the given period.",
            })
            .exactOptional(),
          fiscal_period: z
            .string()
            .meta({
              description:
                'The fiscal period for which the earnings are reported. Examples include: Q1, Q2, H1, FY.',
            })
            .exactOptional(),
          fiscal_year: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The fiscal year in which the earnings period falls.' })
            .exactOptional(),
          importance: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
            })
            .exactOptional(),
          last_updated: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
            })
            .exactOptional(),
          notes: z
            .string()
            .meta({
              description:
                'Additional context, commentary, or clarifying notes related to the earnings event.',
            })
            .exactOptional(),
          previous_eps: z
            .number()
            .meta({
              description:
                "The company's reported earnings per share (EPS) for the previous comparable period.",
            })
            .exactOptional(),
          previous_revenue: z
            .number()
            .meta({
              description: "The company's revenue for the previous comparable fiscal period.",
            })
            .exactOptional(),
          revenue_method: z
            .string()
            .meta({
              description:
                'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), adj (adjusted, non-GAAP figures that exclude certain items like one-time charges or divestitures), and rental (revenue specifically derived from rental operations, typically used by REITs, leasing companies, or businesses with a rental-based model).',
            })
            .exactOptional(),
          revenue_surprise: z
            .number()
            .meta({ description: 'The difference between the actual and estimated revenue.' })
            .exactOptional(),
          revenue_surprise_percent: z
            .number()
            .meta({
              description:
                'The revenue surprise relative to the estimate, as a decimal fraction (0.126 = 12.6%), calculated as revenue_surprise divided by the absolute value of estimated_revenue. Positive is a beat and negative a miss.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The stock symbol of the company reporting earnings.' })
            .exactOptional(),
          time: z
            .string()
            .meta({
              description:
                'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV1FirmsHandler = defineHandler({
  query: z.object({
    benzinga_id: z.string().exactOptional(),
    'benzinga_id.any_of': z.string().exactOptional(),
    'benzinga_id.gt': z.string().exactOptional(),
    'benzinga_id.gte': z.string().exactOptional(),
    'benzinga_id.lt': z.string().exactOptional(),
    'benzinga_id.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('name.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          benzinga_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for this record.' })
            .exactOptional(),
          currency: z
            .string()
            .meta({
              description:
                'Primary currency used by the financial firm, with some entries having null values.',
            })
            .exactOptional(),
          last_updated: z
            .string()
            .meta({
              description:
                "Timestamp indicating when the firm's information was last modified or verified in the database.",
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'The name of a research firm or investment bank which issues ratings.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV1GuidanceHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    positioning: z.string().exactOptional(),
    'positioning.any_of': z.string().exactOptional(),
    'positioning.gt': z.string().exactOptional(),
    'positioning.gte': z.string().exactOptional(),
    'positioning.lt': z.string().exactOptional(),
    'positioning.lte': z.string().exactOptional(),
    importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.any_of': z.string().exactOptional(),
    'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    last_updated: z.string().exactOptional(),
    'last_updated.any_of': z.string().exactOptional(),
    'last_updated.gt': z.string().exactOptional(),
    'last_updated.gte': z.string().exactOptional(),
    'last_updated.lt': z.string().exactOptional(),
    'last_updated.lte': z.string().exactOptional(),
    fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.any_of': z.string().exactOptional(),
    'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fiscal_period: z.string().exactOptional(),
    'fiscal_period.any_of': z.string().exactOptional(),
    'fiscal_period.gt': z.string().exactOptional(),
    'fiscal_period.gte': z.string().exactOptional(),
    'fiscal_period.lt': z.string().exactOptional(),
    'fiscal_period.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          benzinga_id: z
            .string()
            .meta({
              description: 'A unique identifier assigned by Benzinga to the guidance record.',
            })
            .exactOptional(),
          company_name: z
            .string()
            .meta({ description: 'The name of the company issuing guidance.' })
            .exactOptional(),
          currency: z
            .string()
            .meta({
              description:
                'The ISO 4217 code representing the currency in which the company issued its guidance figures.',
            })
            .exactOptional(),
          date: z
            .string()
            .meta({
              description:
                'The calendar date (formatted as YYYY-MM-DD) when the guidance was issued.',
            })
            .exactOptional(),
          eps_method: z
            .string()
            .meta({
              description:
                'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
            })
            .exactOptional(),
          estimated_eps_guidance: z
            .number()
            .meta({
              description:
                "The analyst consensus EPS estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
            })
            .exactOptional(),
          estimated_revenue_guidance: z
            .number()
            .meta({
              description:
                "The analyst consensus revenue estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
            })
            .exactOptional(),
          fiscal_period: z
            .string()
            .meta({
              description:
                'The fiscal quarter to which the guidance applies, such as Q1, Q2, Q3, or Q4.',
            })
            .exactOptional(),
          fiscal_year: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The fiscal year corresponding to the period for which the guidance is issued.',
            })
            .exactOptional(),
          importance: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
            })
            .exactOptional(),
          last_updated: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
            })
            .exactOptional(),
          max_eps_guidance: z
            .number()
            .meta({
              description:
                'The highest EPS value the company expects for the fiscal period if a range was provided.',
            })
            .exactOptional(),
          max_revenue_guidance: z
            .number()
            .meta({
              description:
                'The highest revenue figure the company expects for the fiscal period if a range was provided.',
            })
            .exactOptional(),
          min_eps_guidance: z
            .number()
            .meta({
              description:
                'The lowest EPS value the company expects for the fiscal period if a range was provided.',
            })
            .exactOptional(),
          min_revenue_guidance: z
            .number()
            .meta({
              description:
                'The lowest revenue figure the company expects for the fiscal period if a range was provided.',
            })
            .exactOptional(),
          notes: z
            .string()
            .meta({
              description:
                'Additional descriptive text or commentary provided about the guidance record.',
            })
            .exactOptional(),
          positioning: z
            .string()
            .meta({
              description:
                "Indicates how a particular guidance value is presented relative to other figures disclosed by the company. Possible values are 'primary' (the emphasized figure) and 'secondary' (a supporting or alternate figure)",
            })
            .exactOptional(),
          previous_max_eps_guidance: z
            .number()
            .meta({
              description:
                'The highest EPS value issued in a previous guidance record for the same fiscal period.',
            })
            .exactOptional(),
          previous_max_revenue_guidance: z
            .number()
            .meta({
              description:
                'The highest revenue value issued in a previous guidance record for the same fiscal period.',
            })
            .exactOptional(),
          previous_min_eps_guidance: z
            .number()
            .meta({
              description:
                'The lowest EPS value issued in a previous guidance record for the same fiscal period.',
            })
            .exactOptional(),
          previous_min_revenue_guidance: z
            .number()
            .meta({
              description:
                'The lowest revenue value issued in a previous guidance record for the same fiscal period.',
            })
            .exactOptional(),
          release_type: z
            .string()
            .meta({
              description:
                "Indicates whether the guidance was issued as part of a scheduled earnings release ('official') or as an unscheduled update ('preliminary').",
            })
            .exactOptional(),
          revenue_method: z
            .string()
            .meta({
              description:
                'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles) and adj (adjusted, non-GAAP).',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The stock symbol of the company issuing guidance.' })
            .exactOptional(),
          time: z
            .string()
            .meta({
              description: 'The time of day the guidance was announced, in HH:mm:ss format.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV1RatingsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    last_updated: z.string().exactOptional(),
    'last_updated.gt': z.string().exactOptional(),
    'last_updated.gte': z.string().exactOptional(),
    'last_updated.lt': z.string().exactOptional(),
    'last_updated.lte': z.string().exactOptional(),
    rating_action: z.string().exactOptional(),
    'rating_action.any_of': z.string().exactOptional(),
    'rating_action.gt': z.string().exactOptional(),
    'rating_action.gte': z.string().exactOptional(),
    'rating_action.lt': z.string().exactOptional(),
    'rating_action.lte': z.string().exactOptional(),
    price_target_action: z.string().exactOptional(),
    'price_target_action.any_of': z.string().exactOptional(),
    'price_target_action.gt': z.string().exactOptional(),
    'price_target_action.gte': z.string().exactOptional(),
    'price_target_action.lt': z.string().exactOptional(),
    'price_target_action.lte': z.string().exactOptional(),
    benzinga_id: z.string().exactOptional(),
    'benzinga_id.any_of': z.string().exactOptional(),
    'benzinga_id.gt': z.string().exactOptional(),
    'benzinga_id.gte': z.string().exactOptional(),
    'benzinga_id.lt': z.string().exactOptional(),
    'benzinga_id.lte': z.string().exactOptional(),
    benzinga_analyst_id: z.string().exactOptional(),
    'benzinga_analyst_id.any_of': z.string().exactOptional(),
    'benzinga_analyst_id.gt': z.string().exactOptional(),
    'benzinga_analyst_id.gte': z.string().exactOptional(),
    'benzinga_analyst_id.lt': z.string().exactOptional(),
    'benzinga_analyst_id.lte': z.string().exactOptional(),
    benzinga_firm_id: z.string().exactOptional(),
    'benzinga_firm_id.any_of': z.string().exactOptional(),
    'benzinga_firm_id.gt': z.string().exactOptional(),
    'benzinga_firm_id.gte': z.string().exactOptional(),
    'benzinga_firm_id.lt': z.string().exactOptional(),
    'benzinga_firm_id.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('last_updated.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          adjusted_price_target: z
            .number()
            .meta({
              description: 'The current price target adjusted for stock splits and dividends.',
            })
            .exactOptional(),
          analyst: z
            .string()
            .meta({ description: 'The name of the individual analyst who issued the rating.' })
            .exactOptional(),
          benzinga_analyst_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for this analyst.' })
            .exactOptional(),
          benzinga_calendar_url: z
            .string()
            .meta({ description: 'A link to the Benzinga calendar page for this ticker' })
            .exactOptional(),
          benzinga_firm_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for this firm.' })
            .exactOptional(),
          benzinga_id: z
            .string()
            .meta({ description: 'The identifier used by Benzinga for this record.' })
            .exactOptional(),
          benzinga_news_url: z
            .string()
            .meta({ description: 'A link to the Benzinga articles page for this ticker' })
            .exactOptional(),
          company_name: z
            .string()
            .meta({ description: 'The name of the company being rated.' })
            .exactOptional(),
          currency: z
            .string()
            .meta({
              description: 'The ISO 4217 currency code in which the price target is denominated.',
            })
            .exactOptional(),
          date: z
            .string()
            .meta({
              description:
                'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
            })
            .exactOptional(),
          firm: z
            .string()
            .meta({
              description: 'The name of the research firm or investment bank issuing the rating.',
            })
            .exactOptional(),
          importance: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'A subjective indicator of the importance of the earnings event, on a scale from 0 (lowest) to 5 (highest).',
            })
            .exactOptional(),
          last_updated: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
            })
            .exactOptional(),
          notes: z
            .string()
            .meta({ description: 'Additional context or commentary.' })
            .exactOptional(),
          previous_adjusted_price_target: z
            .number()
            .meta({
              description: 'The previous price target adjusted for stock splits and dividends.',
            })
            .exactOptional(),
          previous_price_target: z
            .number()
            .meta({ description: 'The previous price target set by the analyst.' })
            .exactOptional(),
          previous_rating: z
            .string()
            .meta({ description: 'The previous rating set by the analyst.' })
            .exactOptional(),
          price_percent_change: z
            .number()
            .meta({
              description:
                'The percentage change in price target if price target and previous price target exists',
            })
            .exactOptional(),
          price_target: z
            .number()
            .meta({ description: 'The current price target set by the analyst.' })
            .exactOptional(),
          price_target_action: z
            .string()
            .meta({
              description:
                'The description of the directional change in price target. Possible values include: raises, lowers, maintains, announces, sets.',
            })
            .exactOptional(),
          rating: z
            .string()
            .meta({ description: 'The current rating set by the analyst.' })
            .exactOptional(),
          rating_action: z
            .string()
            .meta({
              description:
                "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The stock symbol of the company being rated.' })
            .exactOptional(),
          time: z
            .string()
            .meta({
              description:
                'The time (formatted as 24-hour HH:MM:SS UTC) when the rating was issued.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getBenzingaV2NewsHandler = defineHandler({
  query: z.object({
    published: z.string().exactOptional(),
    'published.gt': z.string().exactOptional(),
    'published.gte': z.string().exactOptional(),
    'published.lt': z.string().exactOptional(),
    'published.lte': z.string().exactOptional(),
    channels: z.string().exactOptional(),
    'channels.all_of': z.string().exactOptional(),
    'channels.any_of': z.string().exactOptional(),
    tags: z.string().exactOptional(),
    'tags.all_of': z.string().exactOptional(),
    'tags.any_of': z.string().exactOptional(),
    author: z.string().exactOptional(),
    'author.any_of': z.string().exactOptional(),
    'author.gt': z.string().exactOptional(),
    'author.gte': z.string().exactOptional(),
    'author.lt': z.string().exactOptional(),
    'author.lte': z.string().exactOptional(),
    stocks: z.string().exactOptional(),
    'stocks.all_of': z.string().exactOptional(),
    'stocks.any_of': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('published.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          author: z
            .string()
            .meta({
              description: 'The name of the journalist or entity that authored the news article.',
            }),
          benzinga_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The identifier used by Benzinga for this record.' }),
          body: z
            .string()
            .meta({ description: 'The full text content of the news article.' })
            .exactOptional(),
          channels: z
            .array(z.string())
            .meta({
              description:
                "A list of categories or topics that the article belongs to (e.g., 'News', 'Price Target').",
            })
            .exactOptional(),
          images: z
            .array(z.string())
            .meta({ description: 'A list of images associated with the article.' })
            .exactOptional(),
          last_updated: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the news article was last updated in the system.',
            }),
          published: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp (formatted as an ISO 8601 timestamp) when the news article was originally published.',
            }),
          tags: z
            .array(z.string())
            .meta({
              description: 'A list of tags that describe the themes or content of the article.',
            })
            .exactOptional(),
          teaser: z
            .string()
            .meta({ description: "A short summary or lead-in to the news article's content." })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({ description: 'A list of stock or crypto tickers mentioned in the article.' })
            .exactOptional(),
          title: z.string().meta({ description: 'The headline of the news article.' }),
          url: z
            .string()
            .meta({ description: 'The direct link to the source of the news article.' }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getConsumerSpendingEuV1MerchantAggregatesHandler = defineHandler({
  query: z.object({
    transaction_date: z.string().exactOptional(),
    'transaction_date.gt': z.string().exactOptional(),
    'transaction_date.gte': z.string().exactOptional(),
    'transaction_date.lt': z.string().exactOptional(),
    'transaction_date.lte': z.string().exactOptional(),
    name: z.string().exactOptional(),
    'name.any_of': z.string().exactOptional(),
    'name.gt': z.string().exactOptional(),
    'name.gte': z.string().exactOptional(),
    'name.lt': z.string().exactOptional(),
    'name.lte': z.string().exactOptional(),
    user_country: z.enum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']).exactOptional(),
    'user_country.any_of': z.enum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']).exactOptional(),
    channel: z.enum(['online', 'offline', 'bnpl']).exactOptional(),
    'channel.any_of': z.enum(['online', 'offline', 'bnpl']).exactOptional(),
    consumer_type: z.enum(['consumer_credit', 'consumer_debit', 'open_banking']).exactOptional(),
    'consumer_type.any_of': z
      .enum(['consumer_credit', 'consumer_debit', 'open_banking'])
      .exactOptional(),
    parent_name: z.string().exactOptional(),
    'parent_name.any_of': z.string().exactOptional(),
    'parent_name.gt': z.string().exactOptional(),
    'parent_name.gte': z.string().exactOptional(),
    'parent_name.lt': z.string().exactOptional(),
    'parent_name.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('transaction_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          channel: z
            .string()
            .meta({
              description:
                'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
            })
            .exactOptional(),
          consumer_type: z
            .string()
            .meta({
              description:
                'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
            })
            .exactOptional(),
          eight_day_rolling_category_accounts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
            })
            .exactOptional(),
          eight_day_rolling_total_accounts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
            })
            .exactOptional(),
          mcc_group: z
            .string()
            .meta({
              description:
                'Merchant category code group associated with the merchant or payment processor.',
            })
            .exactOptional(),
          merchant_industry: z
            .string()
            .meta({
              description:
                'Industry name based on GICS/BICS/ICB data classification for the merchant.',
            })
            .exactOptional(),
          merchant_ticker: z
            .string()
            .meta({
              description:
                'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
            })
            .exactOptional(),
          parent_name: z
            .string()
            .meta({
              description:
                "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
            })
            .exactOptional(),
          published_date: z.iso
            .date()
            .meta({
              description:
                'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
            })
            .exactOptional(),
          spend_in_distinct_account_key_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
            })
            .exactOptional(),
          spend_in_spend: z
            .number()
            .meta({
              description:
                'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
            })
            .exactOptional(),
          spend_in_transaction_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The count of inbound transactions (refunds, returns).' })
            .exactOptional(),
          spend_out_distinct_account_key_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
            })
            .exactOptional(),
          spend_out_spend: z
            .number()
            .meta({
              description:
                'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
            })
            .exactOptional(),
          spend_out_transaction_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The count of outbound transactions (purchases, payments).' })
            .exactOptional(),
          total_accounts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
            })
            .exactOptional(),
          total_spend: z
            .number()
            .meta({
              description:
                'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
            })
            .exactOptional(),
          total_transactions: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The total count of all transactions (outbound + inbound).' })
            .exactOptional(),
          transaction_currency: z
            .string()
            .meta({
              description:
                'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
            })
            .exactOptional(),
          transaction_date: z.iso
            .date()
            .meta({ description: 'The calendar date when the consumer transactions occurred.' })
            .exactOptional(),
          twenty_eight_day_rolling_category_accounts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
            })
            .exactOptional(),
          twenty_eight_day_rolling_total_accounts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
            })
            .exactOptional(),
          user_country: z
            .string()
            .meta({
              description:
                "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
            }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getConsumerSpendingEuV1MerchantHierarchyHandler = defineHandler({
  query: z.object({
    lookup_name: z.string().exactOptional(),
    'lookup_name.any_of': z.string().exactOptional(),
    'lookup_name.gt': z.string().exactOptional(),
    'lookup_name.gte': z.string().exactOptional(),
    'lookup_name.lt': z.string().exactOptional(),
    'lookup_name.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    listing_status: z.enum(['public', 'private']).exactOptional(),
    'listing_status.any_of': z.enum(['public', 'private']).exactOptional(),
    active_from: z.string().exactOptional(),
    'active_from.gt': z.string().exactOptional(),
    'active_from.gte': z.string().exactOptional(),
    'active_from.lt': z.string().exactOptional(),
    'active_from.lte': z.string().exactOptional(),
    active_to: z.string().exactOptional(),
    'active_to.gt': z.string().exactOptional(),
    'active_to.gte': z.string().exactOptional(),
    'active_to.lt': z.string().exactOptional(),
    'active_to.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('lookup_name.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          active_from: z.iso
            .date()
            .meta({
              description:
                'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
            })
            .exactOptional(),
          active_to: z.iso
            .date()
            .meta({
              description:
                'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
            })
            .exactOptional(),
          category: z
            .string()
            .meta({
              description:
                "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
            })
            .exactOptional(),
          grandparent_name: z
            .string()
            .meta({ description: "Merchant's grandparent business name (Title Case)." })
            .exactOptional(),
          grandparent_ticker: z
            .string()
            .meta({
              description:
                "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
            })
            .exactOptional(),
          great_grandparent_name: z
            .string()
            .meta({
              description:
                "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
            })
            .exactOptional(),
          great_grandparent_ticker: z
            .string()
            .meta({
              description:
                "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
            })
            .exactOptional(),
          industry: z
            .string()
            .meta({ description: 'Industry classification based on GICS/BICS/ICB standards.' })
            .exactOptional(),
          industry_group: z
            .string()
            .meta({
              description: 'Industry group classification based on GICS/BICS/ICB standards.',
            })
            .exactOptional(),
          listing_status: z
            .string()
            .meta({
              description:
                'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
            }),
          lookup_name: z
            .string()
            .meta({
              description:
                "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
            })
            .exactOptional(),
          normalized_name: z
            .string()
            .meta({
              description:
                "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
            })
            .exactOptional(),
          parent_name: z
            .string()
            .meta({
              description:
                "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
            })
            .exactOptional(),
          parent_ticker: z
            .string()
            .meta({
              description:
                "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
            })
            .exactOptional(),
          sector: z
            .string()
            .meta({ description: 'Sector classification based on GICS/BICS/ICB standards.' })
            .exactOptional(),
          sub_industry: z
            .string()
            .meta({ description: 'Sub-industry classification based on GICS/BICS/ICB standards.' })
            .exactOptional(),
          ticker: z
            .string()
            .meta({
              description:
                'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getCryptoV1ExchangesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description:
                'Numeric identifier for the cryptocurrency exchange or trading platform.',
            }),
          name: z
            .string()
            .meta({
              description:
                'Full official name of the cryptocurrency exchange or digital asset trading platform.',
            }),
          type: z
            .string()
            .meta({
              description:
                "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
            }),
          url: z
            .string()
            .meta({ description: 'Official website URL of the cryptocurrency exchange.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getEtfGlobalV1AnalyticsHandler = defineHandler({
  query: z.object({
    composite_ticker: z.string().exactOptional(),
    'composite_ticker.any_of': z.string().exactOptional(),
    'composite_ticker.gt': z.string().exactOptional(),
    'composite_ticker.gte': z.string().exactOptional(),
    'composite_ticker.lt': z.string().exactOptional(),
    'composite_ticker.lte': z.string().exactOptional(),
    processed_date: z.string().exactOptional(),
    'processed_date.gt': z.string().exactOptional(),
    'processed_date.gte': z.string().exactOptional(),
    'processed_date.lt': z.string().exactOptional(),
    'processed_date.lte': z.string().exactOptional(),
    effective_date: z.string().exactOptional(),
    'effective_date.gt': z.string().exactOptional(),
    'effective_date.gte': z.string().exactOptional(),
    'effective_date.lt': z.string().exactOptional(),
    'effective_date.lte': z.string().exactOptional(),
    risk_total_score: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'risk_total_score.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'risk_total_score.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'risk_total_score.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'risk_total_score.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    reward_score: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'reward_score.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'reward_score.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'reward_score.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'reward_score.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quant_total_score: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_total_score.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_total_score.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_total_score.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_total_score.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quant_grade: z.string().exactOptional(),
    'quant_grade.any_of': z.string().exactOptional(),
    'quant_grade.gt': z.string().exactOptional(),
    'quant_grade.gte': z.string().exactOptional(),
    'quant_grade.lt': z.string().exactOptional(),
    'quant_grade.lte': z.string().exactOptional(),
    quant_composite_technical: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_technical.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_technical.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_technical.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_technical.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quant_composite_sentiment: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_sentiment.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_sentiment.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_sentiment.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_sentiment.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quant_composite_behavioral: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_behavioral.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_behavioral.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_behavioral.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_behavioral.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quant_composite_fundamental: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_fundamental.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_fundamental.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_fundamental.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_fundamental.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quant_composite_global: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_global.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_global.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_global.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_global.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quant_composite_quality: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_quality.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_quality.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_quality.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quant_composite_quality.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('composite_ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          composite_ticker: z
            .string()
            .meta({
              description:
                'The stock ticker symbol used to identify this ETF product on exchanges.',
            })
            .exactOptional(),
          effective_date: z.iso
            .date()
            .meta({
              description:
                'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            })
            .exactOptional(),
          processed_date: z.iso
            .date()
            .meta({
              description: 'The date showing when ETF Global received and processed the data.',
            })
            .exactOptional(),
          quant_composite_behavioral: z
            .number()
            .meta({
              description:
                'Behavioral analysis score measuring investor psychology and market behavior patterns.',
            })
            .exactOptional(),
          quant_composite_fundamental: z
            .number()
            .meta({
              description:
                'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
            })
            .exactOptional(),
          quant_composite_global: z
            .number()
            .meta({
              description:
                'Overall global theme score combining sector and country analysis for macro investment views.',
            })
            .exactOptional(),
          quant_composite_quality: z
            .number()
            .meta({
              description:
                'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
            })
            .exactOptional(),
          quant_composite_sentiment: z
            .number()
            .meta({
              description:
                'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
            })
            .exactOptional(),
          quant_composite_technical: z
            .number()
            .meta({
              description:
                'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
            })
            .exactOptional(),
          quant_fundamental_div: z
            .number()
            .meta({
              description:
                "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
            })
            .exactOptional(),
          quant_fundamental_pb: z
            .number()
            .meta({
              description:
                "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
            })
            .exactOptional(),
          quant_fundamental_pcf: z
            .number()
            .meta({
              description:
                "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
            })
            .exactOptional(),
          quant_fundamental_pe: z
            .number()
            .meta({
              description:
                "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
            })
            .exactOptional(),
          quant_global_country: z
            .number()
            .meta({
              description:
                'Quantitative score analyzing global country themes and country-specific market factors.',
            })
            .exactOptional(),
          quant_global_sector: z
            .number()
            .meta({
              description:
                'Quantitative score analyzing global sector themes and sector-specific performance factors.',
            })
            .exactOptional(),
          quant_grade: z
            .string()
            .meta({
              description:
                "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
            })
            .exactOptional(),
          quant_quality_diversification: z
            .number()
            .meta({
              description:
                'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
            })
            .exactOptional(),
          quant_quality_firm: z
            .number()
            .meta({
              description:
                "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
            })
            .exactOptional(),
          quant_quality_liquidity: z
            .number()
            .meta({
              description:
                'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
            })
            .exactOptional(),
          quant_sentiment_iv: z
            .number()
            .meta({
              description:
                'Market sentiment score derived from implied volatility levels in options markets.',
            })
            .exactOptional(),
          quant_sentiment_pc: z
            .number()
            .meta({
              description:
                'Market sentiment score derived from put/call option ratios and options activity.',
            })
            .exactOptional(),
          quant_sentiment_si: z
            .number()
            .meta({
              description:
                'Market sentiment score based on short interest levels and short selling activity.',
            })
            .exactOptional(),
          quant_technical_it: z
            .number()
            .meta({
              description:
                'Intermediate-term technical analysis score evaluating medium-term price trends.',
            })
            .exactOptional(),
          quant_technical_lt: z
            .number()
            .meta({
              description:
                'Long-term technical analysis score assessing extended price trend patterns.',
            })
            .exactOptional(),
          quant_technical_st: z
            .number()
            .meta({
              description:
                'Short-term technical analysis score based on recent price movements and trading patterns.',
            })
            .exactOptional(),
          quant_total_score: z
            .number()
            .meta({
              description:
                "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
            })
            .exactOptional(),
          reward_score: z
            .number()
            .meta({
              description:
                "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
            })
            .exactOptional(),
          risk_country: z
            .number()
            .meta({
              description:
                "A component score assessing country-specific risks based on the ETF's geographic exposure.",
            })
            .exactOptional(),
          risk_deviation: z
            .number()
            .meta({
              description:
                'A component score measuring how much the ETF deviates from expected performance.',
            })
            .exactOptional(),
          risk_efficiency: z
            .number()
            .meta({
              description:
                'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
            })
            .exactOptional(),
          risk_liquidity: z
            .number()
            .meta({
              description:
                'A component score measuring the liquidity risk and ease of trading the ETF.',
            })
            .exactOptional(),
          risk_structure: z
            .number()
            .meta({
              description:
                "A component score evaluating risks related to the ETF's structural design and mechanics.",
            })
            .exactOptional(),
          risk_total_score: z
            .number()
            .meta({
              description:
                "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
            })
            .exactOptional(),
          risk_volatility: z
            .number()
            .meta({
              description:
                "A component score measuring the volatility risk of the ETF's price movements.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getEtfGlobalV1ConstituentsHandler = defineHandler({
  query: z.object({
    composite_ticker: z.string().exactOptional(),
    'composite_ticker.any_of': z.string().exactOptional(),
    'composite_ticker.gt': z.string().exactOptional(),
    'composite_ticker.gte': z.string().exactOptional(),
    'composite_ticker.lt': z.string().exactOptional(),
    'composite_ticker.lte': z.string().exactOptional(),
    constituent_ticker: z.string().exactOptional(),
    'constituent_ticker.any_of': z.string().exactOptional(),
    'constituent_ticker.gt': z.string().exactOptional(),
    'constituent_ticker.gte': z.string().exactOptional(),
    'constituent_ticker.lt': z.string().exactOptional(),
    'constituent_ticker.lte': z.string().exactOptional(),
    effective_date: z.string().exactOptional(),
    'effective_date.gt': z.string().exactOptional(),
    'effective_date.gte': z.string().exactOptional(),
    'effective_date.lt': z.string().exactOptional(),
    'effective_date.lte': z.string().exactOptional(),
    processed_date: z.string().exactOptional(),
    'processed_date.gt': z.string().exactOptional(),
    'processed_date.gte': z.string().exactOptional(),
    'processed_date.lt': z.string().exactOptional(),
    'processed_date.lte': z.string().exactOptional(),
    us_code: z.string().exactOptional(),
    'us_code.any_of': z.string().exactOptional(),
    'us_code.gt': z.string().exactOptional(),
    'us_code.gte': z.string().exactOptional(),
    'us_code.lt': z.string().exactOptional(),
    'us_code.lte': z.string().exactOptional(),
    isin: z.string().exactOptional(),
    'isin.any_of': z.string().exactOptional(),
    'isin.gt': z.string().exactOptional(),
    'isin.gte': z.string().exactOptional(),
    'isin.lt': z.string().exactOptional(),
    'isin.lte': z.string().exactOptional(),
    figi: z.string().exactOptional(),
    'figi.any_of': z.string().exactOptional(),
    'figi.gt': z.string().exactOptional(),
    'figi.gte': z.string().exactOptional(),
    'figi.lt': z.string().exactOptional(),
    'figi.lte': z.string().exactOptional(),
    sedol: z.string().exactOptional(),
    'sedol.any_of': z.string().exactOptional(),
    'sedol.gt': z.string().exactOptional(),
    'sedol.gte': z.string().exactOptional(),
    'sedol.lt': z.string().exactOptional(),
    'sedol.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('composite_ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          asset_class: z
            .string()
            .meta({
              description:
                'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
            })
            .exactOptional(),
          composite_ticker: z
            .string()
            .meta({
              description:
                'The stock ticker symbol of the ETF that holds these constituent securities.',
            })
            .exactOptional(),
          constituent_name: z
            .string()
            .meta({ description: 'The full company or security name of the constituent holding.' })
            .exactOptional(),
          constituent_rank: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
            }),
          constituent_ticker: z
            .string()
            .meta({
              description:
                'The stock ticker symbol of the individual security held within the ETF.',
            })
            .exactOptional(),
          country_of_exchange: z
            .string()
            .meta({
              description:
                'The country where the exchange that lists this constituent security is located.',
            })
            .exactOptional(),
          currency_traded: z
            .string()
            .meta({
              description:
                'The local currency in which this constituent security is denominated and traded.',
            })
            .exactOptional(),
          effective_date: z.iso
            .date()
            .meta({
              description:
                'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            }),
          exchange: z
            .string()
            .meta({
              description:
                'The name of the stock exchange where this constituent security is primarily traded.',
            })
            .exactOptional(),
          figi: z
            .string()
            .meta({
              description:
                'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
            })
            .exactOptional(),
          isin: z
            .string()
            .meta({
              description:
                'The International Securities Identification Number, a global standard for identifying securities.',
            })
            .exactOptional(),
          market_value: z
            .number()
            .meta({
              description: 'The total market value of this constituent position held by the ETF.',
            })
            .exactOptional(),
          processed_date: z.iso
            .date()
            .meta({
              description: 'The date showing when ETF Global received and processed the data.',
            })
            .exactOptional(),
          security_type: z
            .string()
            .meta({
              description:
                "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
            })
            .exactOptional(),
          sedol: z
            .string()
            .meta({
              description:
                'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
            })
            .exactOptional(),
          shares_held: z
            .number()
            .meta({
              description:
                'The number of shares of this constituent security that the ETF currently owns.',
            })
            .exactOptional(),
          us_code: z
            .string()
            .meta({
              description: 'A unique identifier code for the constituent security in US markets.',
            })
            .exactOptional(),
          weight: z
            .number()
            .meta({
              description:
                "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getEtfGlobalV1FundFlowsHandler = defineHandler({
  query: z.object({
    processed_date: z.string().exactOptional(),
    'processed_date.gt': z.string().exactOptional(),
    'processed_date.gte': z.string().exactOptional(),
    'processed_date.lt': z.string().exactOptional(),
    'processed_date.lte': z.string().exactOptional(),
    effective_date: z.string().exactOptional(),
    'effective_date.gt': z.string().exactOptional(),
    'effective_date.gte': z.string().exactOptional(),
    'effective_date.lt': z.string().exactOptional(),
    'effective_date.lte': z.string().exactOptional(),
    composite_ticker: z.string().exactOptional(),
    'composite_ticker.any_of': z.string().exactOptional(),
    'composite_ticker.gt': z.string().exactOptional(),
    'composite_ticker.gte': z.string().exactOptional(),
    'composite_ticker.lt': z.string().exactOptional(),
    'composite_ticker.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('composite_ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          composite_ticker: z
            .string()
            .meta({
              description: 'The stock ticker symbol used to identify this ETF on exchanges.',
            })
            .exactOptional(),
          effective_date: z.iso
            .date()
            .meta({
              description:
                'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            })
            .exactOptional(),
          fund_flow: z
            .number()
            .meta({
              description:
                'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
            })
            .exactOptional(),
          nav: z
            .number()
            .meta({
              description:
                "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
            })
            .exactOptional(),
          processed_date: z.iso
            .date()
            .meta({
              description: 'The date showing when ETF Global received and processed the data.',
            })
            .exactOptional(),
          shares_outstanding: z
            .number()
            .meta({
              description:
                'The total number of ETF shares currently issued and outstanding in the market.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getEtfGlobalV1ProfilesHandler = defineHandler({
  query: z.object({
    processed_date: z.string().exactOptional(),
    'processed_date.gt': z.string().exactOptional(),
    'processed_date.gte': z.string().exactOptional(),
    'processed_date.lt': z.string().exactOptional(),
    'processed_date.lte': z.string().exactOptional(),
    effective_date: z.string().exactOptional(),
    'effective_date.gt': z.string().exactOptional(),
    'effective_date.gte': z.string().exactOptional(),
    'effective_date.lt': z.string().exactOptional(),
    'effective_date.lte': z.string().exactOptional(),
    composite_ticker: z.string().exactOptional(),
    'composite_ticker.any_of': z.string().exactOptional(),
    'composite_ticker.gt': z.string().exactOptional(),
    'composite_ticker.gte': z.string().exactOptional(),
    'composite_ticker.lt': z.string().exactOptional(),
    'composite_ticker.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('composite_ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          administrator: z
            .string()
            .meta({ description: 'The administrator of the ETF.' })
            .exactOptional(),
          advisor: z
            .string()
            .meta({ description: 'The investment advisor of the ETF.' })
            .exactOptional(),
          asset_class: z
            .string()
            .meta({
              description:
                'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
            })
            .exactOptional(),
          aum: z
            .number()
            .meta({
              description:
                'The total assets under management, representing the current market value of all assets held by the ETF.',
            })
            .exactOptional(),
          avg_daily_trading_volume: z
            .number()
            .meta({
              description:
                'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
            })
            .exactOptional(),
          bid_ask_spread: z
            .number()
            .meta({
              description:
                'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
            })
            .exactOptional(),
          call_volume: z.number().meta({ description: 'Call options volume.' }).exactOptional(),
          category: z
            .string()
            .meta({
              description:
                "The broad investment category that describes the ETF's investment focus and strategy.",
            })
            .exactOptional(),
          composite_ticker: z
            .string()
            .meta({
              description:
                'The stock ticker symbol used to identify this ETF product on exchanges.',
            })
            .exactOptional(),
          coupon_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Coupon exposure breakdown for fixed income ETFs.' })
            .exactOptional(),
          creation_fee: z
            .number()
            .meta({ description: 'The fee for creating new shares of the ETF.' })
            .exactOptional(),
          creation_unit_size: z
            .number()
            .meta({ description: 'The size of creation units for the ETF.' })
            .exactOptional(),
          currency_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Currency exposure breakdown of the ETF.' })
            .exactOptional(),
          custodian: z
            .string()
            .meta({ description: 'The custodian of the ETF assets.' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The official name and description of the ETF product.' })
            .exactOptional(),
          development_class: z
            .string()
            .meta({
              description:
                'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
            })
            .exactOptional(),
          discount_premium: z
            .number()
            .meta({ description: 'Discount or premium to net asset value.' })
            .exactOptional(),
          distribution_frequency: z
            .string()
            .meta({ description: 'How frequently the ETF makes distributions.' })
            .exactOptional(),
          distributor: z
            .string()
            .meta({ description: 'The distributor of the ETF.' })
            .exactOptional(),
          effective_date: z.iso
            .date()
            .meta({
              description:
                'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            })
            .exactOptional(),
          fee_waivers: z
            .number()
            .meta({ description: 'Any fee waivers applied to the ETF.' })
            .exactOptional(),
          fiscal_year_end: z
            .string()
            .meta({ description: 'The fiscal year end date for the ETF.' })
            .exactOptional(),
          focus: z
            .string()
            .meta({
              description:
                'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
            })
            .exactOptional(),
          futures_commission_merchant: z
            .string()
            .meta({ description: 'The futures commission merchant, if applicable.' })
            .exactOptional(),
          geographic_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Geographic exposure breakdown of the ETF.' })
            .exactOptional(),
          inception_date: z.iso
            .date()
            .meta({
              description:
                'The date when this ETF was first launched and became available for trading.',
            })
            .exactOptional(),
          industry_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Industry exposure breakdown of the ETF.' })
            .exactOptional(),
          industry_group_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Industry group exposure breakdown of the ETF.' })
            .exactOptional(),
          issuer: z
            .string()
            .meta({
              description:
                'The financial institution or fund company that created and sponsors this ETF.',
            })
            .exactOptional(),
          lead_market_maker: z
            .string()
            .meta({ description: 'The lead market maker for the ETF.' })
            .exactOptional(),
          leverage_style: z
            .string()
            .meta({
              description:
                "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
            }),
          levered_amount: z
            .number()
            .meta({
              description:
                'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
            })
            .exactOptional(),
          listing_exchange: z
            .string()
            .meta({ description: 'The primary exchange where the ETF is listed.' })
            .exactOptional(),
          management_classification: z
            .string()
            .meta({
              description:
                'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
            }),
          management_fee: z
            .number()
            .meta({
              description:
                "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
            })
            .exactOptional(),
          maturity_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Maturity exposure breakdown for fixed income ETFs.' })
            .exactOptional(),
          net_expenses: z
            .number()
            .meta({ description: 'Net expenses after waivers.' })
            .exactOptional(),
          num_holdings: z
            .number()
            .meta({ description: 'Number of holdings in the ETF.' })
            .exactOptional(),
          options_available: z
            .int32()
            .meta({ description: 'Availability of options on the ETF.' })
            .exactOptional(),
          options_volume: z
            .number()
            .meta({ description: 'Options trading volume for the ETF.' })
            .exactOptional(),
          other_expenses: z
            .number()
            .meta({ description: 'Other expenses charged by the ETF.' })
            .exactOptional(),
          portfolio_manager: z
            .string()
            .meta({ description: 'The portfolio manager of the ETF.' })
            .exactOptional(),
          primary_benchmark: z
            .string()
            .meta({
              description:
                'The main index or benchmark that this ETF is designed to track or replicate.',
            })
            .exactOptional(),
          processed_date: z.iso
            .date()
            .meta({
              description: 'The date showing when ETF Global received and processed the data.',
            })
            .exactOptional(),
          product_type: z
            .string()
            .meta({
              description:
                "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
            }),
          put_call_ratio: z
            .number()
            .meta({ description: 'Put/call ratio for options on the ETF.' })
            .exactOptional(),
          put_volume: z.number().meta({ description: 'Put options volume.' }).exactOptional(),
          region: z
            .string()
            .meta({
              description:
                'The geographic region or area of the world where the ETF concentrates its investments.',
            })
            .exactOptional(),
          sector_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Sector exposure breakdown of the ETF.' })
            .exactOptional(),
          short_interest: z
            .number()
            .meta({ description: 'Short interest in the ETF.' })
            .exactOptional(),
          subadvisor: z
            .string()
            .meta({ description: 'The subadvisor of the ETF, if applicable.' })
            .exactOptional(),
          subindustry_exposure: z
            .array(z.object({ key: z.string(), value: z.number() }))
            .meta({ description: 'Sub-industry exposure breakdown of the ETF.' })
            .exactOptional(),
          tax_classification: z
            .string()
            .meta({
              description:
                'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
            })
            .exactOptional(),
          total_expenses: z
            .number()
            .meta({
              description:
                'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
            })
            .exactOptional(),
          transfer_agent: z
            .string()
            .meta({ description: 'The transfer agent for the ETF.' })
            .exactOptional(),
          trustee: z.string().meta({ description: 'The trustee of the ETF.' }).exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getEtfGlobalV1TaxonomiesHandler = defineHandler({
  query: z.object({
    processed_date: z.string().exactOptional(),
    'processed_date.gt': z.string().exactOptional(),
    'processed_date.gte': z.string().exactOptional(),
    'processed_date.lt': z.string().exactOptional(),
    'processed_date.lte': z.string().exactOptional(),
    effective_date: z.string().exactOptional(),
    'effective_date.gt': z.string().exactOptional(),
    'effective_date.gte': z.string().exactOptional(),
    'effective_date.lt': z.string().exactOptional(),
    'effective_date.lte': z.string().exactOptional(),
    composite_ticker: z.string().exactOptional(),
    'composite_ticker.any_of': z.string().exactOptional(),
    'composite_ticker.gt': z.string().exactOptional(),
    'composite_ticker.gte': z.string().exactOptional(),
    'composite_ticker.lt': z.string().exactOptional(),
    'composite_ticker.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('composite_ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          asset_class: z
            .string()
            .meta({
              description:
                'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
            })
            .exactOptional(),
          category: z
            .string()
            .meta({
              description:
                "The broad investment category that describes the ETF's investment focus and strategy.",
            })
            .exactOptional(),
          composite_ticker: z
            .string()
            .meta({
              description:
                'The stock ticker symbol used to identify this ETF product on exchanges.',
            })
            .exactOptional(),
          country: z
            .string()
            .meta({ description: 'The specific country focus of the ETF, if applicable.' })
            .exactOptional(),
          credit_quality_rating: z
            .string()
            .meta({ description: 'Credit quality rating for fixed income ETFs.' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The official name and description of the ETF product.' })
            .exactOptional(),
          development_class: z
            .string()
            .meta({
              description:
                'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
            })
            .exactOptional(),
          duration: z
            .string()
            .meta({ description: 'The duration characteristics for fixed income ETFs.' })
            .exactOptional(),
          effective_date: z.iso
            .date()
            .meta({
              description:
                'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            })
            .exactOptional(),
          esg: z
            .string()
            .meta({ description: 'Environmental, Social, and Governance characteristics.' })
            .exactOptional(),
          exposure_mechanism: z
            .string()
            .meta({ description: 'The mechanism used to achieve exposure.' })
            .exactOptional(),
          factor: z
            .string()
            .meta({ description: 'Factor exposure characteristics of the ETF.' })
            .exactOptional(),
          focus: z
            .string()
            .meta({
              description:
                'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
            })
            .exactOptional(),
          hedge_reset: z
            .string()
            .meta({ description: 'The frequency of hedge reset, if applicable.' })
            .exactOptional(),
          holdings_disclosure_frequency: z
            .string()
            .meta({ description: 'How frequently holdings are disclosed.' })
            .exactOptional(),
          inception_date: z.iso
            .date()
            .meta({
              description:
                'The date when this ETF was first launched and became available for trading.',
            })
            .exactOptional(),
          isin: z
            .string()
            .meta({
              description:
                'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
            })
            .exactOptional(),
          issuer: z
            .string()
            .meta({
              description:
                'The financial institution or fund company that created and sponsors this ETF.',
            })
            .exactOptional(),
          leverage_reset: z
            .string()
            .meta({ description: 'The frequency of leverage reset, if applicable.' })
            .exactOptional(),
          leverage_style: z
            .string()
            .meta({
              description:
                "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
            }),
          levered_amount: z
            .number()
            .meta({
              description:
                'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
            })
            .exactOptional(),
          management_classification: z
            .string()
            .meta({
              description:
                'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
            }),
          management_style: z
            .string()
            .meta({
              description:
                'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
            })
            .exactOptional(),
          maturity: z
            .string()
            .meta({ description: 'The maturity profile for fixed income ETFs.' })
            .exactOptional(),
          objective: z
            .string()
            .meta({ description: 'The primary investment objective of the ETF.' })
            .exactOptional(),
          primary_benchmark: z
            .string()
            .meta({
              description:
                'The main index or benchmark that this ETF is designed to track or replicate.',
            })
            .exactOptional(),
          processed_date: z.iso
            .date()
            .meta({
              description: 'The date showing when ETF Global received and processed the data.',
            })
            .exactOptional(),
          product_type: z
            .string()
            .meta({
              description:
                "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
            }),
          rebalance_frequency: z
            .string()
            .meta({ description: 'How frequently the ETF rebalances its holdings.' })
            .exactOptional(),
          reconstitution_frequency: z
            .string()
            .meta({ description: 'How frequently the index is reconstituted.' })
            .exactOptional(),
          region: z
            .string()
            .meta({
              description:
                'The geographic region or area of the world where the ETF concentrates its investments.',
            })
            .exactOptional(),
          secondary_objective: z
            .string()
            .meta({ description: 'The secondary investment objective, if applicable.' })
            .exactOptional(),
          selection_methodology: z
            .string()
            .meta({ description: 'The methodology used to select securities.' })
            .exactOptional(),
          selection_universe: z
            .string()
            .meta({ description: 'The universe from which securities are selected.' })
            .exactOptional(),
          strategic_focus: z
            .string()
            .meta({ description: 'The strategic investment focus of the ETF.' })
            .exactOptional(),
          targeted_focus: z
            .string()
            .meta({ description: 'The targeted investment focus of the ETF.' })
            .exactOptional(),
          tax_classification: z
            .string()
            .meta({
              description:
                'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
            })
            .exactOptional(),
          us_code: z
            .string()
            .meta({
              description: 'A unique identifier code that identifies this ETF in US markets.',
            })
            .exactOptional(),
          weighting_methodology: z
            .string()
            .meta({ description: 'The methodology used to weight holdings.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFedV1FundingConditionsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          date: z.iso
            .date()
            .meta({ description: 'Calendar date of the observation (YYYY-MM-DD).' })
            .exactOptional(),
          effective_fed_funds_rate: z
            .float32()
            .meta({
              description:
                'Federal Funds Effective Rate as a percentage (DFF series from FRED); published daily.',
            })
            .exactOptional(),
          effective_fed_funds_volume: z
            .float32()
            .meta({
              description:
                'Total transaction volume underlying the effective federal funds rate calculation, in billions of U.S. dollars; reported on business days.',
            })
            .exactOptional(),
          fed_funds_target_lower: z
            .float32()
            .meta({
              description:
                'Lower bound of the federal funds target range as a percentage (DFEDTARL series from FRED); posted every calendar day.',
            })
            .exactOptional(),
          fed_funds_target_upper: z
            .float32()
            .meta({
              description:
                'Upper bound of the federal funds target range as a percentage (DFEDTARU series from FRED); posted every calendar day.',
            })
            .exactOptional(),
          fed_overnight_repo_treasury_amount: z
            .float32()
            .meta({
              description:
                'NY Fed overnight repo operation amount against Treasury collateral, in billions of U.S. dollars (RPONTSYD series from FRED); reported on business days.',
            })
            .exactOptional(),
          fed_overnight_reverse_repo_treasury_amount: z
            .float32()
            .meta({
              description:
                'NY Fed overnight reverse repo operation amount against Treasury collateral, in billions of U.S. dollars (RRPONTSYD series from FRED); reported on business days.',
            })
            .exactOptional(),
          financial_commercial_paper_90d_rate: z
            .float32()
            .meta({
              description:
                '90-day AA financial commercial paper interest rate as a percentage, quoted on a discount basis (DCPF3M series from FRED); reported on business days, with occasional source-level gaps.',
            })
            .exactOptional(),
          interest_on_reserve_balances: z
            .float32()
            .meta({
              description:
                'Interest rate paid on reserve balances as a percentage (IORB series from FRED); posted every calendar day.',
            })
            .exactOptional(),
          nonfinancial_commercial_paper_90d_rate: z
            .float32()
            .meta({
              description:
                '90-day AA nonfinancial commercial paper interest rate as a percentage, quoted on a discount basis (DCPN3M series from FRED); reported on business days, with occasional source-level gaps.',
            })
            .exactOptional(),
          obfr_25th_percentile: z
            .float32()
            .meta({
              description:
                '25th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
            })
            .exactOptional(),
          obfr_75th_percentile: z
            .float32()
            .meta({
              description:
                '75th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
            })
            .exactOptional(),
          obfr_volume: z
            .float32()
            .meta({
              description:
                'Total transaction volume underlying the OBFR calculation, in billions of U.S. dollars; reported on business days.',
            })
            .exactOptional(),
          overnight_bank_funding_rate: z
            .float32()
            .meta({
              description:
                'Overnight Bank Funding Rate (OBFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
            })
            .exactOptional(),
          secured_overnight_financing_rate: z
            .float32()
            .meta({
              description:
                'Secured Overnight Financing Rate (SOFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
            })
            .exactOptional(),
          sofr_25th_percentile: z
            .float32()
            .meta({
              description:
                '25th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
            })
            .exactOptional(),
          sofr_75th_percentile: z
            .float32()
            .meta({
              description:
                '75th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
            })
            .exactOptional(),
          sofr_volume: z
            .float32()
            .meta({
              description:
                'Total transaction volume underlying the SOFR calculation, in billions of U.S. dollars; reported on business days.',
            })
            .exactOptional(),
          tgcr_25th_percentile: z
            .float32()
            .meta({
              description:
                '25th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
            })
            .exactOptional(),
          tgcr_75th_percentile: z
            .float32()
            .meta({
              description:
                '75th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
            })
            .exactOptional(),
          tri_party_general_collateral_rate: z
            .float32()
            .meta({
              description:
                'Tri-Party General Collateral Rate (TGCR) as a percentage; published by the Federal Reserve Bank of New York as a repo reference rate and reported on business days.',
            })
            .exactOptional(),
          tri_party_general_collateral_volume: z
            .float32()
            .meta({
              description:
                'Total transaction volume underlying the TGCR calculation, in billions of U.S. dollars; reported on business days.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFedV1InflationHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          cpi: z
            .float32()
            .meta({
              description:
                'Consumer Price Index (CPI) for All Urban Consumers — a standard measure of headline inflation based on a fixed basket of goods and services, not seasonally adjusted.',
            })
            .exactOptional(),
          cpi_core: z
            .float32()
            .meta({
              description:
                'Core Consumer Price Index — the CPI excluding food and energy, used to understand underlying inflation trends without short-term volatility.',
            })
            .exactOptional(),
          cpi_year_over_year: z
            .float32()
            .meta({
              description:
                'Year-over-year percentage change in the headline CPI — the most commonly cited inflation rate in public discourse and economic policy.',
            })
            .exactOptional(),
          date: z
            .string()
            .meta({ description: 'Calendar date of the observation (YYYY‑MM‑DD).' })
            .exactOptional(),
          pce: z
            .float32()
            .meta({
              description:
                'Personal Consumption Expenditures (PCE) Price Index — a broader measure of inflation used by the Federal Reserve, reflecting actual consumer spending patterns and updated basket weights.',
            })
            .exactOptional(),
          pce_core: z
            .float32()
            .meta({
              description:
                "Core PCE Price Index — excludes food and energy prices from the PCE index, and is the Fed's preferred measure of underlying inflation.",
            })
            .exactOptional(),
          pce_spending: z
            .float32()
            .meta({
              description:
                'Nominal Personal Consumption Expenditures — total dollar value of consumer spending in the U.S. economy, reported in billions of dollars and not adjusted for inflation.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFedV1InflationExpectationsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          date: z
            .string()
            .meta({ description: 'Calendar date of the observation (YYYY‑MM‑DD).' })
            .exactOptional(),
          forward_years_5_to_10: z
            .float32()
            .meta({
              description:
                "5-Year, 5-Year Forward Inflation Expectation Rate — the market's expectation of average annual inflation for the 5-year period beginning 5 years from now, based on the spread between forward nominal and real yields.",
            })
            .exactOptional(),
          market_10_year: z
            .float32()
            .meta({
              description:
                "10-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 10 years, based on the spread between 10-year nominal Treasury yields and 10-year TIPS yields.",
            })
            .exactOptional(),
          market_5_year: z
            .float32()
            .meta({
              description:
                "5-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 5 years, based on the spread between 5-year nominal Treasury yields and 5-year TIPS yields.",
            })
            .exactOptional(),
          model_10_year: z
            .float32()
            .meta({
              description:
                'The Cleveland Fed’s 10-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            })
            .exactOptional(),
          model_1_year: z
            .float32()
            .meta({
              description:
                'The Cleveland Fed’s 1-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            })
            .exactOptional(),
          model_30_year: z
            .float32()
            .meta({
              description:
                'The Cleveland Fed’s 30-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            })
            .exactOptional(),
          model_5_year: z
            .float32()
            .meta({
              description:
                'The Cleveland Fed’s 5-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFedV1LaborMarketHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          avg_hourly_earnings: z
            .float32()
            .meta({
              description:
                'Average hourly earnings of all employees on private nonfarm payrolls in USD (CES0500000003 series from FRED).',
            })
            .exactOptional(),
          date: z
            .string()
            .meta({ description: 'Calendar date of the observation (YYYY-MM-DD).' })
            .exactOptional(),
          job_openings: z
            .float32()
            .meta({
              description: 'Total nonfarm job openings in thousands (JTSJOL series from FRED).',
            })
            .exactOptional(),
          labor_force_participation_rate: z
            .float32()
            .meta({
              description:
                'Civilian labor force participation rate as a percentage of the civilian noninstitutional population (CIVPART series from FRED).',
            })
            .exactOptional(),
          unemployment_rate: z
            .float32()
            .meta({
              description:
                'Civilian unemployment rate as a percentage of the labor force (UNRATE series from FRED).',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFedV1TreasuryYieldsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          date: z
            .string()
            .meta({ description: 'Calendar date of the yield observation (YYYY-MM-DD).' })
            .exactOptional(),
          yield_10_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_1_month: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 1-Month Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_1_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 1-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_20_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 20-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_2_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_30_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 30-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_3_month: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 3-Month Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_3_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 3-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_5_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 5-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_6_month: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 6-Month Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
          yield_7_year: z
            .float32()
            .meta({
              description:
                'Market Yield on U.S. Treasury Securities at 7-Year Constant Maturity, Quoted on an Investment Basis',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getForexV1ExchangesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'Numeric identifier for the forex trading venue or institution.',
            }),
          name: z
            .string()
            .meta({
              description:
                'Full name of the foreign exchange trading venue, platform, or financial institution.',
            }),
          type: z
            .string()
            .meta({
              description:
                "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
            }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1AggsTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({
    resolution: z.string().default('1session').exactOptional(),
    window_start: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .exactOptional(),
    'window_start.gte': z.string().exactOptional(),
    'window_start.gt': z.string().exactOptional(),
    'window_start.lte': z.string().exactOptional(),
    'window_start.lt': z.string().exactOptional(),
    sort: z
      .enum(['window_start.asc', 'window_start.desc'])
      .default('window_start.desc')
      .meta({ examples: ['window_start.desc'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, the URL to the next page of results.' })
      .exactOptional(),
    results: z.array(
      z.object({
        close: z.number().meta({ description: 'The last price within the timeframe.' }),
        dollar_volume: z
          .number()
          .meta({
            description:
              'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
          }),
        high: z.number().meta({ description: 'The highest price within the timeframe.' }),
        low: z.number().meta({ description: 'The lowest price within the timeframe.' }),
        open: z.number().meta({ description: 'The opening price within the timeframe.' }),
        session_end_date: z
          .string()
          .meta({
            description:
              "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
          }),
        settlement_price: z
          .number()
          .meta({
            description:
              'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
          })
          .exactOptional(),
        ticker: z.string().meta({ description: 'The ticker for the contract.' }),
        transactions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of transactions that occurred within the timeframe.' }),
        volume: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of contracts that traded within the timeframe.' }),
        window_start: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The timestamp of the beginning of the candlestick’s aggregation window.',
          }),
      }),
    ),
    status: z.string().meta({ description: 'The status of the response.' }),
  }),
})

export const getFuturesV1ContractsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    product_code: z.string().exactOptional(),
    'product_code.any_of': z.string().exactOptional(),
    'product_code.gt': z.string().exactOptional(),
    'product_code.gte': z.string().exactOptional(),
    'product_code.lt': z.string().exactOptional(),
    'product_code.lte': z.string().exactOptional(),
    provider_id: z.string().exactOptional(),
    provider_product_id: z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    type: z.enum(['single', 'combo']).exactOptional(),
    'type.any_of': z.enum(['single', 'combo']).exactOptional(),
    first_trade_date: z.string().exactOptional(),
    'first_trade_date.gt': z.string().exactOptional(),
    'first_trade_date.gte': z.string().exactOptional(),
    'first_trade_date.lt': z.string().exactOptional(),
    'first_trade_date.lte': z.string().exactOptional(),
    last_trade_date: z.string().exactOptional(),
    'last_trade_date.gt': z.string().exactOptional(),
    'last_trade_date.gte': z.string().exactOptional(),
    'last_trade_date.lt': z.string().exactOptional(),
    'last_trade_date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('product_code.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          active: z
            .boolean()
            .meta({
              description:
                'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
            }),
          date: z.iso
            .date()
            .meta({
              description:
                'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
            }),
          days_to_maturity: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                "The number of calendar days between the 'date' and the contract's final settlement date.",
            })
            .exactOptional(),
          first_trade_date: z.iso
            .date()
            .meta({ description: 'The first day on which the contract was tradeable.' })
            .exactOptional(),
          group_code: z
            .string()
            .meta({
              description:
                'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
            })
            .exactOptional(),
          last_trade_date: z.iso
            .date()
            .meta({ description: 'The last day on which the contract was tradeable.' })
            .exactOptional(),
          max_order_quantity: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The maximum order quantity.' })
            .exactOptional(),
          min_order_quantity: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The minimum order quantity.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of this contract.' }).exactOptional(),
          product_code: z
            .string()
            .meta({ description: "The identifier for the contract's product." })
            .exactOptional(),
          provider_id: z
            .string()
            .meta({
              description:
                'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
            })
            .exactOptional(),
          provider_product_id: z
            .string()
            .meta({
              description:
                'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
            })
            .exactOptional(),
          settlement_date: z.iso
            .date()
            .meta({ description: 'The date on which this contract settles.' })
            .exactOptional(),
          settlement_tick_size: z
            .number()
            .meta({ description: 'The tick size for settlement.' })
            .exactOptional(),
          spread_tick_size: z
            .number()
            .meta({ description: 'The tick size for spreads.' })
            .exactOptional(),
          ticker: z.string().meta({ description: 'The ticker for the contract.' }).exactOptional(),
          trade_tick_size: z
            .number()
            .meta({ description: 'The tick size for trades.' })
            .exactOptional(),
          trading_venue: z
            .string()
            .meta({
              description:
                'The trading venue (MIC) for the exchange on which this contract trades.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1ExchangesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          acronym: z
            .string()
            .meta({
              description:
                "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Numeric identifier for the futures exchange or trading venue.' }),
          locale: z
            .string()
            .meta({ description: 'Geographic location code where the exchange operates.' }),
          mic: z
            .string()
            .meta({
              description:
                'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
            }),
          operating_mic: z
            .string()
            .meta({ description: 'Operating Market Identifier Code for the futures exchange.' })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
            }),
          url: z
            .string()
            .meta({ description: 'Official website URL of the futures exchange organization.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1MarketStatusHandler = defineHandler({
  query: z.object({
    product_code: z.string().exactOptional(),
    'product_code.any_of': z.string().exactOptional(),
    'product_code.gt': z.string().exactOptional(),
    'product_code.gte': z.string().exactOptional(),
    'product_code.lt': z.string().exactOptional(),
    'product_code.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          market_event: z
            .string()
            .meta({ description: 'The current status of the market for the product.' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the futures product.' })
            .exactOptional(),
          product_code: z
            .string()
            .meta({
              description: 'The product code of the futures contracts for which you want statuses.',
            })
            .exactOptional(),
          session_end_date: z.iso
            .date()
            .meta({ description: 'The trading date for the current session.' })
            .exactOptional(),
          timestamp: z
            .string()
            .meta({ description: 'The timestamp for the given market event.' })
            .exactOptional(),
          trading_venue: z
            .string()
            .meta({
              description:
                'The trading venue (MIC) for the exchange on which the corresponding product trades.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1ProductsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    'name.any_of': z.string().exactOptional(),
    'name.gt': z.string().exactOptional(),
    'name.gte': z.string().exactOptional(),
    'name.lt': z.string().exactOptional(),
    'name.lte': z.string().exactOptional(),
    product_code: z.string().exactOptional(),
    'product_code.any_of': z.string().exactOptional(),
    'product_code.gt': z.string().exactOptional(),
    'product_code.gte': z.string().exactOptional(),
    'product_code.lt': z.string().exactOptional(),
    'product_code.lte': z.string().exactOptional(),
    provider_id: z.string().exactOptional(),
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    trading_venue: z.string().exactOptional(),
    'trading_venue.any_of': z.string().exactOptional(),
    'trading_venue.gt': z.string().exactOptional(),
    'trading_venue.gte': z.string().exactOptional(),
    'trading_venue.lt': z.string().exactOptional(),
    'trading_venue.lte': z.string().exactOptional(),
    sector: z
      .enum([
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
      ])
      .exactOptional(),
    'sector.any_of': z
      .enum([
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
      ])
      .exactOptional(),
    sub_sector: z
      .enum([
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
      ])
      .exactOptional(),
    'sub_sector.any_of': z
      .enum([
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
      ])
      .exactOptional(),
    asset_class: z.enum(['alt_investment', 'commodity', 'financials']).exactOptional(),
    'asset_class.any_of': z.enum(['alt_investment', 'commodity', 'financials']).exactOptional(),
    asset_sub_class: z
      .enum([
        'agricultural',
        'commodity_index',
        'energy',
        'equity',
        'foreign_exchange',
        'freight',
        'housing',
        'interest_rate',
        'metals',
        'weather',
      ])
      .exactOptional(),
    'asset_sub_class.any_of': z
      .enum([
        'agricultural',
        'commodity_index',
        'energy',
        'equity',
        'foreign_exchange',
        'freight',
        'housing',
        'interest_rate',
        'metals',
        'weather',
      ])
      .exactOptional(),
    type: z.enum(['single', 'combo']).exactOptional(),
    'type.any_of': z.enum(['single', 'combo']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          asset_class: z
            .string()
            .meta({ description: 'The asset class to which the product belongs.' })
            .exactOptional(),
          asset_sub_class: z
            .string()
            .meta({ description: 'The asset sub-class to which the product belongs.' })
            .exactOptional(),
          clearing_symbol: z
            .string()
            .meta({
              description:
                "The clearing symbol assigned to this product by the exchange's clearing house.",
            })
            .exactOptional(),
          clearing_venue: z
            .string()
            .meta({
              description:
                "The exchange identifier for the clearing house that clears this product's contracts.",
            })
            .exactOptional(),
          date: z.iso
            .date()
            .meta({
              description:
                'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
            })
            .exactOptional(),
          last_updated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time at which this product was last updated.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The full name of the product.' }).exactOptional(),
          price_quotation: z
            .string()
            .meta({ description: 'The quoted price for this product.' })
            .exactOptional(),
          product_code: z
            .string()
            .meta({ description: 'The identifier for the product.' })
            .exactOptional(),
          provider_id: z
            .string()
            .meta({
              description:
                'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
            })
            .exactOptional(),
          sector: z
            .string()
            .meta({ description: 'The sector to which the product belongs.' })
            .exactOptional(),
          settlement_currency_code: z
            .string()
            .meta({ description: 'The currency in which this product settles.' })
            .exactOptional(),
          settlement_method: z
            .string()
            .meta({
              description:
                'The method of settlement for this product (Financially Settled or Deliverable).',
            })
            .exactOptional(),
          settlement_type: z
            .string()
            .meta({ description: 'The type of settlement for this product.' })
            .exactOptional(),
          strategy_type: z
            .string()
            .meta({
              description:
                'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
            })
            .exactOptional(),
          sub_sector: z
            .string()
            .meta({ description: 'The sub-sector to which the product belongs.' })
            .exactOptional(),
          trade_currency_code: z
            .string()
            .meta({ description: "The currency in which this product's contracts trade." })
            .exactOptional(),
          trading_venue: z
            .string()
            .meta({
              description:
                "The trading venue (MIC) for the exchange on which this product's contracts trade.",
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
            })
            .exactOptional(),
          unit_of_measure: z
            .string()
            .meta({ description: 'The unit of measure for this product.' })
            .exactOptional(),
          unit_of_measure_qty: z
            .float32()
            .meta({ description: 'The quantity of the unit of measure for this product.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1QuotesTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    session_end_date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('timestamp.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          ask_price: z
            .number()
            .meta({
              description:
                'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
            })
            .exactOptional(),
          ask_size: z
            .int32()
            .meta({
              description:
                'The quote size represents the number of futures contracts available at the given ask price.',
            })
            .exactOptional(),
          ask_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The time when the ask price was submitted to the exchange.' })
            .exactOptional(),
          bid_price: z
            .number()
            .meta({
              description:
                'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
            })
            .exactOptional(),
          bid_size: z
            .int32()
            .meta({
              description:
                'The quote size represents the number of futures contracts available at the given bid price.',
            })
            .exactOptional(),
          bid_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The time when the bid price was submitted to the exchange.' })
            .exactOptional(),
          channel: z
            .int32()
            .meta({ description: 'The CME multicast channel this event was sourced from.' }),
          report_sequence: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The reporting sequence number.' }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The unique sequence number assigned to this quote by the exchange.',
            }),
          session_end_date: z.iso
            .date()
            .meta({
              description:
                'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({
              description:
                'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
            }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The time when the quote was generated at the exchange to nanosecond precision.',
            }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1SchedulesHandler = defineHandler({
  query: z.object({
    product_code: z.string().exactOptional(),
    'product_code.any_of': z.string().exactOptional(),
    'product_code.gt': z.string().exactOptional(),
    'product_code.gte': z.string().exactOptional(),
    'product_code.lt': z.string().exactOptional(),
    'product_code.lte': z.string().exactOptional(),
    session_end_date: z.string().exactOptional(),
    'session_end_date.gt': z.string().exactOptional(),
    'session_end_date.gte': z.string().exactOptional(),
    'session_end_date.lt': z.string().exactOptional(),
    'session_end_date.lte': z.string().exactOptional(),
    trading_venue: z.string().exactOptional(),
    'trading_venue.any_of': z.string().exactOptional(),
    'trading_venue.gt': z.string().exactOptional(),
    'trading_venue.gte': z.string().exactOptional(),
    'trading_venue.lt': z.string().exactOptional(),
    'trading_venue.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('product_code.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          event: z
            .string()
            .meta({ description: 'The type of session on the given trading date.' })
            .exactOptional(),
          product_code: z
            .string()
            .meta({ description: 'The product code of the futures contract.' })
            .exactOptional(),
          product_name: z
            .string()
            .meta({
              description: 'The name of the futures product to which this schedule applies.',
            })
            .exactOptional(),
          session_end_date: z.iso
            .date()
            .meta({
              description:
                'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
            })
            .exactOptional(),
          timestamp: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The timestamp for the given market event.' })
            .exactOptional(),
          trading_venue: z
            .string()
            .meta({
              description:
                "The trading venue (MIC) for the exchange on which this schedule's product trades.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1SnapshotHandler = defineHandler({
  query: z.object({
    product_code: z.string().exactOptional(),
    'product_code.any_of': z.string().exactOptional(),
    'product_code.gt': z.string().exactOptional(),
    'product_code.gte': z.string().exactOptional(),
    'product_code.lt': z.string().exactOptional(),
    'product_code.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          details: z.object({
            product_code: z.string().exactOptional(),
            settlement_date: z.iso
              .date()
              .meta({ description: 'The day that this contract is settled.' })
              .exactOptional(),
            ticker: z.string().exactOptional(),
          }),
          last_minute: z
            .object({
              close: z
                .number()
                .meta({ description: 'The price at the end of the minute bar.' })
                .exactOptional(),
              high: z
                .number()
                .meta({ description: 'The highest price reached in the minute bar.' })
                .exactOptional(),
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'The timestamp indicating the most recent update to the minute bar.',
                })
                .exactOptional(),
              low: z
                .number()
                .meta({ description: 'The lowest price reached in the minute bar.' })
                .exactOptional(),
              open: z
                .number()
                .meta({ description: 'The opening price at the start of the minute bar.' })
                .exactOptional(),
              timeframe: z
                .string()
                .meta({
                  description:
                    'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                })
                .exactOptional(),
              volume: z
                .number()
                .meta({ description: 'The number of contracts traded in the minute bar.' })
                .exactOptional(),
            })
            .exactOptional(),
          last_quote: z
            .object({
              ask: z
                .number()
                .meta({ description: 'The lowest price a seller is willing to accept.' })
                .exactOptional(),
              ask_size: z
                .int32()
                .meta({ description: 'The number of contracts available at the ask price.' })
                .exactOptional(),
              ask_timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The time when the best ask price was last updated.' })
                .exactOptional(),
              bid: z
                .number()
                .meta({ description: 'The highest price a buyer is willing to pay.' })
                .exactOptional(),
              bid_size: z
                .int32()
                .meta({ description: 'The number of contracts available at the bid price.' })
                .exactOptional(),
              bid_timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The time when the best bid price was last updated.' })
                .exactOptional(),
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The time when the quote was generated at the exchange to nanosecond precision.',
                })
                .exactOptional(),
              timeframe: z
                .string()
                .meta({
                  description:
                    'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          last_trade: z
            .object({
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The time when the trade was generated at the exchange to nanosecond precision.',
                })
                .exactOptional(),
              price: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
                })
                .exactOptional(),
              size: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The total number of contracts exchanged between buyers and sellers on a given trade.',
                })
                .exactOptional(),
              timeframe: z
                .string()
                .meta({
                  description:
                    'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          session: z
            .object({
              change: z
                .number()
                .meta({ description: 'The change in price during this session.' })
                .exactOptional(),
              change_percent: z
                .number()
                .meta({ description: 'The percentage change in price during this session.' })
                .exactOptional(),
              close: z
                .number()
                .meta({ description: 'The price at the end of the session.' })
                .exactOptional(),
              high: z
                .number()
                .meta({ description: 'The highest price reached in the session.' })
                .exactOptional(),
              low: z
                .number()
                .meta({ description: 'The lowest price reached in the session.' })
                .exactOptional(),
              open: z
                .number()
                .meta({ description: 'The opening price at the start of the session.' })
                .exactOptional(),
              previous_settlement: z
                .number()
                .meta({ description: 'The settlement price of the previous session.' })
                .exactOptional(),
              settlement_price: z
                .number()
                .meta({ description: 'The final settlement price at the end of the session.' })
                .exactOptional(),
              volume: z
                .number()
                .meta({ description: 'The number of contracts traded in the session.' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getFuturesV1TradesTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    session_end_date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('timestamp.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          channel: z
            .int32()
            .meta({ description: 'The CME multicast channel this event was sourced from.' }),
          price: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
            })
            .exactOptional(),
          report_sequence: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The reporting sequence number.' }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The unique sequence number assigned to this trade.' }),
          session_end_date: z.iso
            .date()
            .meta({
              description:
                'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
            })
            .exactOptional(),
          size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The total number of contracts exchanged between buyers and sellers on a given trade.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({
              description:
                'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
            }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The time when the trade was generated at the exchange to nanosecond precision.',
            }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1AdminMessagesHandler = defineHandler({
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    exchange: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .exactOptional(),
    sort: z.string().default('timestamp.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          exchange: z
            .int32()
            .meta({ description: 'The exchange ID. See Exchanges mapping for details.' }),
          id: z
            .string()
            .meta({
              description:
                'The unique identifier for this admin message, composed of the SIP timestamp and the sequence number.',
            }),
          message: z
            .string()
            .meta({ description: 'The administrative message text as distributed by OPRA.' }),
          retransmission: z
            .boolean()
            .meta({ description: 'True if this record was retransmitted. Omitted when false.' })
            .exactOptional(),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which admin events happened. These are increasing and unique, but will not always be sequential.',
            }),
          timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The SIP timestamp in Unix nanoseconds.' }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1AnalyticsHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    underlying_ticker: z.string().exactOptional(),
    'underlying_ticker.any_of': z.string().exactOptional(),
    expiration_date: z.string().exactOptional(),
    contract_type: z.enum(['call', 'put']).exactOptional(),
    'contract_type.any_of': z.enum(['call', 'put']).exactOptional(),
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          ask: z
            .number()
            .meta({ description: 'NBBO ask 15 minutes before the close' })
            .exactOptional(),
          bid: z
            .number()
            .meta({ description: 'NBBO bid 15 minutes before the close' })
            .exactOptional(),
          contract_type: z.string().meta({ description: 'call or put' }),
          date: z.iso.date().meta({ description: 'The trading date the values reflect' }),
          delta: z
            .number()
            .meta({ description: 'Change in option price per $1 move in the underlying' })
            .exactOptional(),
          dividend_yield: z
            .number()
            .meta({
              description:
                'The most recent regular dividend by ex-date times its yearly frequency, divided by underlying_price, as a decimal. 0 if none',
            }),
          exercise_style: z.string().meta({ description: 'american or european' }),
          expiration_date: z.iso.date().meta({ description: 'Contract expiration date' }),
          gamma: z
            .number()
            .meta({ description: 'Change in delta per $1 move in the underlying' })
            .exactOptional(),
          implied_volatility: z
            .number()
            .meta({
              description:
                'Annualized implied volatility solved against option_price, as a decimal (0.48 means 48%). Null when the solver cannot produce a value',
            })
            .exactOptional(),
          model: z.string().meta({ description: 'Pricing model: binomial' }),
          open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                "Open interest as published the morning of date, for the prior trading day's close",
            })
            .exactOptional(),
          option_price: z
            .number()
            .meta({
              description:
                'The option price the solver used: the NBBO midpoint 15 minutes before the close',
            })
            .exactOptional(),
          quote_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Nanosecond timestamp of the NBBO used' })
            .exactOptional(),
          rho: z
            .number()
            .meta({
              description:
                'Change in option price per 1 percentage point move in the risk-free rate',
            })
            .exactOptional(),
          risk_free_rate: z
            .number()
            .meta({
              description:
                "Annualized Treasury yield at the option's maturity, interpolated on the curve published before date, as a decimal",
            })
            .exactOptional(),
          root: z.string().meta({ description: 'Option root symbol' }).exactOptional(),
          strike_price: z.number().meta({ description: 'Contract strike price' }),
          theta: z
            .number()
            .meta({ description: 'Change in option price per calendar day' })
            .exactOptional(),
          ticker: z
            .string()
            .meta({
              description: 'Options contract ticker in Massive format (e.g. O:AMD261121C00220000)',
            }),
          underlying_price: z
            .number()
            .meta({
              description:
                'Underlying price used by the solver: the last SIP trade, or the last published index value, at or before 15 minutes before the close',
            })
            .exactOptional(),
          underlying_ticker: z.string().meta({ description: 'Underlying symbol' }).exactOptional(),
          underlying_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Nanosecond timestamp of the underlying price used' })
            .exactOptional(),
          vega: z
            .number()
            .meta({ description: 'Change in option price per 1 point move in implied volatility' })
            .exactOptional(),
          volume: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Contracts traded on date' }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1AnalyticsExpirationHandler = defineHandler({
  query: z.object({
    underlying_ticker: z.string().exactOptional(),
    'underlying_ticker.any_of': z.string().exactOptional(),
    expiration_date: z.string().exactOptional(),
    'expiration_date.gt': z.string().exactOptional(),
    'expiration_date.gte': z.string().exactOptional(),
    'expiration_date.lt': z.string().exactOptional(),
    'expiration_date.lte': z.string().exactOptional(),
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          date: z.iso
            .date()
            .meta({
              description:
                "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
            }),
          delta_exposure: z
            .number()
            .meta({
              description:
                'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
            })
            .exactOptional(),
          excluded_open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
            })
            .exactOptional(),
          expiration_date: z.iso
            .date()
            .meta({
              description: 'The expiration date of the contracts (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          gamma_exposure: z
            .number()
            .meta({
              description:
                'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
            })
            .exactOptional(),
          gamma_exposure_calls: z
            .number()
            .meta({
              description:
                'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
            })
            .exactOptional(),
          gamma_exposure_puts: z
            .number()
            .meta({
              description:
                'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
            })
            .exactOptional(),
          max_pain: z
            .number()
            .meta({
              description:
                'The strike price at which the open contracts of this expiration date have the smallest total value if the underlying asset settles there. Every strike price of the expiration date is a candidate. If strike prices tie, the lower one. Null if the expiration date has no open interest.',
            })
            .exactOptional(),
          open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_calls: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_puts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_with_greeks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
            })
            .exactOptional(),
          underlying_price: z
            .number()
            .meta({
              description:
                'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract of the expiration date has Greeks.',
            })
            .exactOptional(),
          underlying_ticker: z
            .string()
            .meta({
              description:
                'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1AnalyticsStrikeHandler = defineHandler({
  query: z.object({
    underlying_ticker: z.string().exactOptional(),
    'underlying_ticker.any_of': z.string().exactOptional(),
    strike_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          date: z.iso
            .date()
            .meta({
              description:
                "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
            }),
          delta_exposure: z
            .number()
            .meta({
              description:
                'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
            })
            .exactOptional(),
          excluded_open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
            })
            .exactOptional(),
          gamma_exposure: z
            .number()
            .meta({
              description:
                'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
            })
            .exactOptional(),
          gamma_exposure_calls: z
            .number()
            .meta({
              description:
                'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
            })
            .exactOptional(),
          gamma_exposure_puts: z
            .number()
            .meta({
              description:
                'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
            })
            .exactOptional(),
          open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_calls: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_puts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_with_greeks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
            })
            .exactOptional(),
          strike_price: z
            .number()
            .meta({
              description:
                'The strike price. The values sum the contracts of all expiration dates at this strike price.',
            })
            .exactOptional(),
          underlying_price: z
            .number()
            .meta({
              description:
                'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract at this strike price has Greeks.',
            })
            .exactOptional(),
          underlying_ticker: z
            .string()
            .meta({
              description:
                'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1AnalyticsUnderlyingHandler = defineHandler({
  query: z.object({
    underlying_ticker: z.string().exactOptional(),
    'underlying_ticker.any_of': z.string().exactOptional(),
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          call_wall: z
            .number()
            .meta({
              description:
                'The strike price at or above underlying_price with the largest call gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no call contract at or above underlying_price has gamma exposure.',
            })
            .exactOptional(),
          date: z.iso
            .date()
            .meta({
              description:
                "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
            }),
          delta_exposure: z
            .number()
            .meta({
              description:
                'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
            })
            .exactOptional(),
          excluded_open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
            })
            .exactOptional(),
          gamma_exposure: z
            .number()
            .meta({
              description:
                'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
            })
            .exactOptional(),
          gamma_exposure_calls: z
            .number()
            .meta({
              description:
                'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
            })
            .exactOptional(),
          gamma_exposure_puts: z
            .number()
            .meta({
              description:
                'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
            })
            .exactOptional(),
          gamma_flip: z
            .number()
            .meta({
              description:
                'The price where the running sum of net gamma exposure changes sign. The sum runs over the strike prices from the lowest up, and the price is interpolated linearly between the two adjacent strike prices. If the sum changes sign more than once, the crossing nearest underlying_price. Strike prices without gamma exposure are skipped. Null if the sum does not change sign.',
            })
            .exactOptional(),
          open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_calls: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_puts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
            })
            .exactOptional(),
          open_interest_with_greeks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
            })
            .exactOptional(),
          put_call_ratio: z
            .number()
            .meta({
              description:
                'open_interest_puts divided by open_interest_calls. Null if there is no call open interest.',
            })
            .exactOptional(),
          put_wall: z
            .number()
            .meta({
              description:
                'The strike price at or below underlying_price with the most negative put gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no put contract at or below underlying_price has gamma exposure.',
            })
            .exactOptional(),
          underlying_price: z
            .number()
            .meta({
              description:
                'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract has Greeks.',
            })
            .exactOptional(),
          underlying_ticker: z
            .string()
            .meta({
              description:
                'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1ExchangesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          acronym: z
            .string()
            .meta({
              description:
                "Exchange acronym or short name (e.g., 'ISE', 'GEMX') - may be null for some venues.",
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Numeric identifier for the options trading venue or exchange.' }),
          locale: z.string().meta({ description: 'Geographic location code.' }),
          mic: z
            .string()
            .meta({
              description:
                'Market Identifier Code (MIC) - ISO 10383 standard four-character code identifying the specific options market.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Full official name of the options exchange or trading venue.' }),
          operating_mic: z
            .string()
            .meta({
              description:
                'Operating Market Identifier Code - identifies the parent organization or operating entity.',
            })
            .exactOptional(),
          participant_id: z
            .string()
            .meta({
              description:
                'Single-character participant identifier used in consolidator market data feeds and options trade reporting.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                "Type of venue: 'exchange' for options exchanges, 'SIP' for Securities Information Processors like OPRA (Options Price Reporting Authority).",
            }),
          url: z
            .string()
            .meta({
              description:
                'Official website URL of the organization operating the options exchange.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1OpenInterestHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    root: z.string().exactOptional(),
    'root.any_of': z.string().exactOptional(),
    'root.gt': z.string().exactOptional(),
    'root.gte': z.string().exactOptional(),
    'root.lt': z.string().exactOptional(),
    'root.lte': z.string().exactOptional(),
    contract_type: z.enum(['call', 'put']).exactOptional(),
    'contract_type.any_of': z.enum(['call', 'put']).exactOptional(),
    expiration_date: z.string().exactOptional(),
    'expiration_date.gt': z.string().exactOptional(),
    'expiration_date.gte': z.string().exactOptional(),
    'expiration_date.lt': z.string().exactOptional(),
    'expiration_date.lte': z.string().exactOptional(),
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          contract_type: z
            .string()
            .meta({ description: 'The contract type. Possible values: call, put.' })
            .exactOptional(),
          date: z.iso
            .date()
            .meta({
              description:
                'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
            }),
          expiration_date: z.iso
            .date()
            .meta({ description: 'The date the contract expires (formatted as YYYY-MM-DD).' })
            .exactOptional(),
          open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of outstanding contracts that have not been closed or exercised, as of the last open interest update of the day.',
            })
            .exactOptional(),
          root: z
            .string()
            .meta({
              description:
                'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
            })
            .exactOptional(),
          strike_price: z
            .number()
            .meta({ description: 'The strike price of the contract.' })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
          underlying_ticker: z
            .string()
            .meta({
              description:
                "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1OpenInterestUnderlyingHandler = defineHandler({
  query: z.object({
    underlying_ticker: z.string().exactOptional(),
    'underlying_ticker.any_of': z.string().exactOptional(),
    'underlying_ticker.gt': z.string().exactOptional(),
    'underlying_ticker.gte': z.string().exactOptional(),
    'underlying_ticker.lt': z.string().exactOptional(),
    'underlying_ticker.lte': z.string().exactOptional(),
    date: z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          date: z.iso
            .date()
            .meta({
              description:
                'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
            }),
          open_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Total open interest across every contract on the underlying.' })
            .exactOptional(),
          open_interest_calls: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: "Total open interest across the underlying's call contracts." }),
          open_interest_puts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: "Total open interest across the underlying's put contracts." }),
          underlying_ticker: z
            .string()
            .meta({
              description:
                'The ticker of the underlying (e.g., SPX). Totals cover every root on the underlying, so weekly roots (SPXW) and roots adjusted after a corporate action (AMCR1) are included.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV1UnusualTradesHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    sip_timestamp: z.string().exactOptional(),
    'sip_timestamp.gt': z.string().exactOptional(),
    'sip_timestamp.gte': z.string().exactOptional(),
    'sip_timestamp.lt': z.string().exactOptional(),
    'sip_timestamp.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('sip_timestamp.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          conditions: z
            .array(z.int32())
            .meta({
              description:
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          exchange: z
            .int32()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            })
            .exactOptional(),
          flags: z
            .array(z.string())
            .meta({
              description:
                'The unusual-activity cases the trade meets, as a list. Values: block_premium (notional premium of $100,000 or more), block_size (1,000 contracts or more), iso (intermarket sweep, condition 219). A trade that meets several cases carries every matching flag.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole contract of this trade.',
            })
            .exactOptional(),
          root: z
            .string()
            .meta({
              description:
                'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
            })
            .exactOptional(),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
            }),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            }),
          size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The size of a trade (also known as volume), in contracts.' })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
          underlying_ticker: z
            .string()
            .meta({
              description:
                "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV3QuotesTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .exactOptional(),
    sort: z.string().default('timestamp.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          ask_exchange: z
            .int32()
            .meta({ description: 'The exchange ID reporting the ask side of the quote.' }),
          ask_price: z.number().meta({ description: 'The ask price.' }),
          ask_size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The size available at the ask price.' }),
          bid_exchange: z
            .int32()
            .meta({ description: 'The exchange ID reporting the bid side of the quote.' }),
          bid_price: z.number().meta({ description: 'The bid price.' }),
          bid_size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The size available at the bid price.' }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
            }),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getOptionsV3TradesTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .exactOptional(),
    sort: z.string().default('timestamp.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          conditions: z
            .array(z.int32())
            .meta({
              description:
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          exchange: z.int32().meta({ description: 'The exchange ID.' }),
          participant_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole contract of this trade.',
            }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
            })
            .exactOptional(),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            })
            .exactOptional(),
          size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The size of a trade (also known as volume).' }),
          ticker: z
            .string()
            .meta({ description: 'The options ticker symbol (e.g., O:SPY260123C00687000).' }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksDevTradesTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({
    sip_timestamp: z.string().exactOptional(),
    'sip_timestamp.gt': z.string().exactOptional(),
    'sip_timestamp.gte': z.string().exactOptional(),
    'sip_timestamp.lt': z.string().exactOptional(),
    'sip_timestamp.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('sip_timestamp.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          conditions: z
            .array(z.int32())
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          correction: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The trade correction indicator.' })
            .exactOptional(),
          exchange: z
            .int32()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            })
            .exactOptional(),
          participant_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
            }),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            }),
          size: z.int32().meta({ description: 'The size of a trade (also known as volume).' }),
          size_fraction: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The fractional size of a trade (also known as volume).' }),
          tape: z
            .int32()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            })
            .exactOptional(),
          ticker: z.string().meta({ description: 'The ticker symbol.' }),
          trf_id: z
            .int32()
            .meta({
              description: 'The ID for the Trade Reporting Facility where the trade took place.',
            })
            .exactOptional(),
          trf_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilings10KVXSectionsHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    section: z.enum(['business', 'risk_factors']).exactOptional(),
    'section.any_of': z.enum(['business', 'risk_factors']).exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    period_end: z.string().exactOptional(),
    'period_end.gt': z.string().exactOptional(),
    'period_end.gte': z.string().exactOptional(),
    'period_end.lt': z.string().exactOptional(),
    'period_end.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('period_end.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          cik: z
            .string()
            .meta({ description: 'SEC Central Index Key (10 digits, zero-padded).' })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'SEC URL source for the full filing.' })
            .exactOptional(),
          period_end: z.iso
            .date()
            .meta({
              description: 'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          section: z
            .string()
            .meta({
              description:
                "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
            })
            .exactOptional(),
          text: z
            .string()
            .meta({
              description:
                'Full raw text content of the section, including headers and formatting.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Stock ticker symbol for the company.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilings10KVX0SectionsHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    section: z.enum(['business', 'risk_factors']).exactOptional(),
    'section.any_of': z.enum(['business', 'risk_factors']).exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    period_end: z.string().exactOptional(),
    'period_end.gt': z.string().exactOptional(),
    'period_end.gte': z.string().exactOptional(),
    'period_end.lt': z.string().exactOptional(),
    'period_end.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('period_end.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          cik: z
            .string()
            .meta({ description: 'SEC Central Index Key (10 digits, zero-padded).' })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'SEC URL source for the full filing.' })
            .exactOptional(),
          period_end: z.iso
            .date()
            .meta({
              description: 'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          section: z
            .string()
            .meta({
              description:
                "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
            })
            .exactOptional(),
          text: z
            .string()
            .meta({
              description:
                'Full raw text content of the section, including headers and formatting.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Stock ticker symbol for the company.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilings8KVXDisclosuresHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.any_of': z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    tertiary_category: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accession_number: z
            .string()
            .meta({
              description:
                "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({ description: 'SEC Central Index Key of the filer (10 digits, zero-padded).' })
            .exactOptional(),
          filing_date: z
            .string()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({
              description:
                'Direct URL to the full submission text file for the filing on SEC EDGAR.',
            })
            .exactOptional(),
          primary_category: z
            .string()
            .meta({
              description:
                "Top-level disclosure category (e.g., 'financial_results'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            })
            .exactOptional(),
          secondary_category: z
            .string()
            .meta({
              description:
                "Mid-level disclosure category (e.g., 'earnings_announcement'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            })
            .exactOptional(),
          supporting_text: z
            .string()
            .meta({
              description:
                'A verbatim excerpt from the filing text supporting the assigned categories.',
            })
            .exactOptional(),
          tertiary_category: z
            .string()
            .meta({
              description:
                "Most specific disclosure category (e.g., 'quarterly_results'). Filtering on this column must use an exact match. See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'A list of ticker symbols for the filing company. Multiple symbols may indicate different share classes; empty if no ticker is currently mapped to the filer.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilings8KVXTextHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    form_type: z.string().exactOptional(),
    'form_type.any_of': z.string().exactOptional(),
    'form_type.gt': z.string().exactOptional(),
    'form_type.gte': z.string().exactOptional(),
    'form_type.lt': z.string().exactOptional(),
    'form_type.lte': z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accession_number: z
            .string()
            .meta({
              description:
                "SEC accession number uniquely identifying the filing (e.g., '0000004962-25-000002').",
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({ description: 'SEC Central Index Key (10 digits, zero-padded).' })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'SEC URL source for the full filing.' })
            .exactOptional(),
          form_type: z
            .string()
            .meta({ description: "SEC form type (e.g., '8-K', '8-K/A' for amendments)." })
            .exactOptional(),
          items_text: z
            .string()
            .meta({
              description:
                'Parsed text content from the 8-K filing, including item numbers and descriptions.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Stock ticker symbol for the company.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilingsVX13FHandler = defineHandler({
  query: z.object({
    filer_cik: z.string().exactOptional(),
    'filer_cik.any_of': z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accession_number: z
            .string()
            .meta({
              description:
                "Unique SEC accession number for the filing (e.g., '0000950123-24-011775').",
            })
            .exactOptional(),
          cusip: z
            .string()
            .meta({ description: 'The CUSIP identifier for the held security.' })
            .exactOptional(),
          file_number: z
            .string()
            .meta({ description: 'The 13F-specific file number assigned to the filer.' })
            .exactOptional(),
          filer_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
            })
            .exactOptional(),
          filer_name: z
            .string()
            .meta({
              description:
                "Name of the institutional investment manager filing the report, as reported on the filing's cover page. Null for older text-format filings (before mid-2013), which do not report it in a structured field.",
            })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'Direct URL to the filing on the SEC EDGAR website.' })
            .exactOptional(),
          film_number: z
            .string()
            .meta({ description: 'SEC EDGAR film number for the filing.' })
            .exactOptional(),
          form_type: z
            .string()
            .meta({
              description:
                "SEC form type (e.g., '13F-HR' for holdings report, '13F-HR/A' for amended report).",
            })
            .exactOptional(),
          investment_discretion: z
            .string()
            .meta({
              description:
                'Type of investment discretion. Possible values: SOLE, SHARED, DFND (defined).',
            })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({ description: 'Name of the company whose securities are held.' })
            .exactOptional(),
          market_value: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Market value of the holding in USD.' })
            .exactOptional(),
          other_managers: z
            .array(z.string())
            .meta({
              description:
                'List of names of other manager(s) sharing investment discretion over the reported holdings, if applicable.',
            })
            .exactOptional(),
          period: z.iso
            .date()
            .meta({
              description: 'The quarter end date that the filing covers (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          put_call: z
            .string()
            .meta({
              description:
                'Indicates if the holding is a put or call option. Possible values: PUT, CALL, or empty for common stock.',
            })
            .exactOptional(),
          shares_or_principal_amount: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of shares or principal amount held.' })
            .exactOptional(),
          shares_or_principal_type: z
            .string()
            .meta({
              description:
                'Type of amount reported. Possible values: SH (shares), PRN (principal amount).',
            })
            .exactOptional(),
          title_of_class: z
            .string()
            .meta({
              description: "Description of the class of securities held (e.g., 'COM', 'CL A').",
            })
            .exactOptional(),
          voting_authority_none: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of shares with no voting authority.' })
            .exactOptional(),
          voting_authority_shared: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of shares with shared voting authority.' })
            .exactOptional(),
          voting_authority_sole: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of shares with sole voting authority.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilingsVXForm3Handler = defineHandler({
  query: z.object({
    issuer_cik: z.string().exactOptional(),
    'issuer_cik.any_of': z.string().exactOptional(),
    owner_cik: z.string().exactOptional(),
    'owner_cik.any_of': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    form_type: z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accession_number: z
            .string()
            .meta({
              description:
                "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            })
            .exactOptional(),
          aff_10b5_one: z
            .boolean()
            .meta({
              description:
                'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
            })
            .exactOptional(),
          date_of_original_submission: z.iso
            .date()
            .meta({
              description:
                'Date of the original filing submission for amendment filings (3/A). Null for initial filings (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          direct_or_indirect: z
            .string()
            .meta({ description: "Whether ownership is direct ('D') or indirect ('I')." })
            .exactOptional(),
          exercise_date: z.iso
            .date()
            .meta({
              description: 'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          exercise_price: z
            .number()
            .meta({ description: 'Exercise or conversion price of derivative securities in USD.' })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'Direct URL to the filing on the SEC EDGAR website.' })
            .exactOptional(),
          footnotes: z
            .array(
              z.object({ description: z.string().exactOptional(), id: z.string().exactOptional() }),
            )
            .meta({
              description:
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
            })
            .exactOptional(),
          form_type: z
            .string()
            .meta({ description: "SEC form type ('3' for initial filing, '3/A' for amendments)." })
            .exactOptional(),
          is_director: z
            .boolean()
            .meta({ description: 'Whether the reporting owner is a director of the issuer.' })
            .exactOptional(),
          is_officer: z
            .boolean()
            .meta({ description: 'Whether the reporting owner is an officer of the issuer.' })
            .exactOptional(),
          is_other: z
            .boolean()
            .meta({
              description: 'Whether the reporting owner has another relationship with the issuer.',
            })
            .exactOptional(),
          is_ten_percent_owner: z
            .boolean()
            .meta({
              description:
                'Whether the reporting owner holds 10% or more of a class of equity securities.',
            })
            .exactOptional(),
          issuer_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({ description: 'Name of the issuer company as reported in the filing.' })
            .exactOptional(),
          nature_of_ownership: z
            .string()
            .meta({ description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse')." })
            .exactOptional(),
          not_subject_to_section_16: z
            .boolean()
            .meta({
              description:
                'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
            })
            .exactOptional(),
          officer_title: z
            .string()
            .meta({ description: 'Title of the officer, if the reporting owner is an officer.' })
            .exactOptional(),
          owner_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            })
            .exactOptional(),
          owner_name: z
            .string()
            .meta({ description: 'Name of the reporting owner (individual or entity).' })
            .exactOptional(),
          period_of_report: z.iso
            .date()
            .meta({
              description: 'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          remarks: z
            .string()
            .meta({ description: 'Additional remarks included in the filing.' })
            .exactOptional(),
          security_title: z
            .string()
            .meta({
              description:
                "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            })
            .exactOptional(),
          security_type: z
            .string()
            .meta({ description: "Type of security ('non-derivative' or 'derivative')." })
            .exactOptional(),
          shares_owned: z
            .number()
            .meta({ description: 'Number of shares beneficially owned.' })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            })
            .exactOptional(),
          underlying_security_shares: z
            .number()
            .meta({ description: 'Number of underlying shares for derivative holdings.' })
            .exactOptional(),
          underlying_security_title: z
            .string()
            .meta({ description: 'Title of the underlying security for derivative holdings.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilingsVXForm4Handler = defineHandler({
  query: z.object({
    issuer_cik: z.string().exactOptional(),
    'issuer_cik.any_of': z.string().exactOptional(),
    owner_cik: z.string().exactOptional(),
    'owner_cik.any_of': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    form_type: z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    transaction_code: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accession_number: z
            .string()
            .meta({
              description:
                "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            })
            .exactOptional(),
          aff_10b5_one: z
            .boolean()
            .meta({
              description:
                'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
            })
            .exactOptional(),
          date_of_original_submission: z.iso
            .date()
            .meta({
              description:
                'Date of the original filing submission for amendment filings (4/A). Null for standard filings (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          deemed_execution_date: z.iso
            .date()
            .meta({
              description:
                'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          direct_or_indirect: z
            .string()
            .meta({ description: "Whether ownership is direct ('D') or indirect ('I')." })
            .exactOptional(),
          equity_swap_involved: z
            .boolean()
            .meta({ description: 'Whether an equity swap was involved in the transaction.' })
            .exactOptional(),
          exercise_date: z.iso
            .date()
            .meta({
              description: 'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          exercise_price: z
            .number()
            .meta({ description: 'Exercise or conversion price of derivative securities in USD.' })
            .exactOptional(),
          expiration_date: z.iso
            .date()
            .meta({
              description: 'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'Direct URL to the filing on the SEC EDGAR website.' })
            .exactOptional(),
          footnotes: z
            .array(
              z.object({ description: z.string().exactOptional(), id: z.string().exactOptional() }),
            )
            .meta({
              description:
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
            })
            .exactOptional(),
          form_type: z
            .string()
            .meta({ description: "SEC form type ('4' for standard filing, '4/A' for amendments)." })
            .exactOptional(),
          is_director: z
            .boolean()
            .meta({ description: 'Whether the reporting owner is a director of the issuer.' })
            .exactOptional(),
          is_officer: z
            .boolean()
            .meta({ description: 'Whether the reporting owner is an officer of the issuer.' })
            .exactOptional(),
          is_other: z
            .boolean()
            .meta({
              description: 'Whether the reporting owner has another relationship with the issuer.',
            })
            .exactOptional(),
          is_ten_percent_owner: z
            .boolean()
            .meta({
              description:
                'Whether the reporting owner holds 10% or more of a class of equity securities.',
            })
            .exactOptional(),
          issuer_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({ description: 'Name of the issuer company as reported in the filing.' })
            .exactOptional(),
          nature_of_ownership: z
            .string()
            .meta({ description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse')." })
            .exactOptional(),
          not_subject_to_section_16: z
            .boolean()
            .meta({
              description:
                'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
            })
            .exactOptional(),
          officer_title: z
            .string()
            .meta({ description: 'Title of the officer, if the reporting owner is an officer.' })
            .exactOptional(),
          owner_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            })
            .exactOptional(),
          owner_name: z
            .string()
            .meta({ description: 'Name of the reporting owner (individual or entity).' })
            .exactOptional(),
          period_of_report: z.iso
            .date()
            .meta({
              description: 'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          record_type: z
            .string()
            .meta({ description: "Type of record in the filing (e.g., 'transaction', 'holding')." })
            .exactOptional(),
          remarks: z
            .string()
            .meta({ description: 'Additional remarks included in the filing.' })
            .exactOptional(),
          security_title: z
            .string()
            .meta({
              description:
                "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            })
            .exactOptional(),
          security_type: z
            .string()
            .meta({ description: "Type of security ('non-derivative' or 'derivative')." })
            .exactOptional(),
          shares_owned_following_transaction: z
            .number()
            .meta({ description: 'Total shares beneficially owned after the transaction.' })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            })
            .exactOptional(),
          transaction_acquired_disposed: z
            .string()
            .meta({ description: "Whether shares were acquired ('A') or disposed of ('D')." })
            .exactOptional(),
          transaction_code: z
            .string()
            .meta({
              description:
                "SEC transaction code indicating the type of transaction (e.g., 'P' for purchase, 'S' for sale, 'A' for grant/award, 'M' for exercise/conversion).",
            })
            .exactOptional(),
          transaction_date: z.iso
            .date()
            .meta({ description: 'Date of the transaction (formatted as YYYY-MM-DD).' })
            .exactOptional(),
          transaction_price_per_share: z
            .number()
            .meta({ description: 'Price per share of the transaction in USD.' })
            .exactOptional(),
          transaction_shares: z
            .number()
            .meta({ description: 'Number of shares involved in the transaction.' })
            .exactOptional(),
          transaction_timeliness: z
            .string()
            .meta({ description: "Timeliness of the filing: 'O' (on time) or 'L' (late)." })
            .exactOptional(),
          transaction_value: z
            .number()
            .meta({
              description:
                'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported.',
            })
            .exactOptional(),
          underlying_security_shares: z
            .number()
            .meta({ description: 'Number of underlying shares for derivative transactions.' })
            .exactOptional(),
          underlying_security_title: z
            .string()
            .meta({ description: 'Title of the underlying security for derivative transactions.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilingsVXForm5Handler = defineHandler({
  query: z.object({
    issuer_cik: z.string().exactOptional(),
    'issuer_cik.any_of': z.string().exactOptional(),
    owner_cik: z.string().exactOptional(),
    'owner_cik.any_of': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    form_type: z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    transaction_code: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accession_number: z
            .string()
            .meta({
              description:
                "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            })
            .exactOptional(),
          aff_10b5_one: z
            .boolean()
            .meta({
              description:
                'Whether the filing indicates a transaction made pursuant to a Rule 10b5-1 trading plan. Filing-level; null on filings before the checkbox was introduced (2023).',
            })
            .exactOptional(),
          date_of_original_submission: z.iso
            .date()
            .meta({
              description:
                'Date of the original filing submission for amendment filings (5/A). Null for standard filings (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          deemed_execution_date: z.iso
            .date()
            .meta({
              description:
                'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          direct_or_indirect: z
            .string()
            .meta({ description: "Whether ownership is direct ('D') or indirect ('I')." })
            .exactOptional(),
          equity_swap_involved: z
            .boolean()
            .meta({ description: 'Whether an equity swap was involved in the transaction.' })
            .exactOptional(),
          exercise_date: z.iso
            .date()
            .meta({
              description: 'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          exercise_price: z
            .number()
            .meta({ description: 'Exercise or conversion price of derivative securities in USD.' })
            .exactOptional(),
          expiration_date: z.iso
            .date()
            .meta({
              description: 'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'Direct URL to the filing on the SEC EDGAR website.' })
            .exactOptional(),
          footnotes: z
            .array(
              z.object({ description: z.string().exactOptional(), id: z.string().exactOptional() }),
            )
            .meta({
              description:
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
            })
            .exactOptional(),
          form3_holdings_reported: z
            .boolean()
            .meta({
              description:
                'Whether the filing reports holdings that should have been reported on a Form 3. Filing-level, repeated on every row of the filing. Null if not stated.',
            })
            .exactOptional(),
          form4_transactions_reported: z
            .boolean()
            .meta({
              description:
                'Whether the filing reports transactions that should have been reported on a Form 4. Filing-level, repeated on every row of the filing. Null if not stated.',
            })
            .exactOptional(),
          form_type: z
            .string()
            .meta({ description: "SEC form type ('5' for standard filing, '5/A' for amendments)." })
            .exactOptional(),
          is_director: z
            .boolean()
            .meta({ description: 'Whether the reporting owner is a director of the issuer.' })
            .exactOptional(),
          is_officer: z
            .boolean()
            .meta({ description: 'Whether the reporting owner is an officer of the issuer.' })
            .exactOptional(),
          is_other: z
            .boolean()
            .meta({
              description: 'Whether the reporting owner has another relationship with the issuer.',
            })
            .exactOptional(),
          is_ten_percent_owner: z
            .boolean()
            .meta({
              description:
                'Whether the reporting owner holds 10% or more of a class of equity securities.',
            })
            .exactOptional(),
          issuer_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({ description: 'Name of the issuer company as reported in the filing.' })
            .exactOptional(),
          nature_of_ownership: z
            .string()
            .meta({ description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse')." })
            .exactOptional(),
          not_subject_to_section_16: z
            .boolean()
            .meta({
              description:
                'Whether the reporting owner is no longer subject to Section 16 of the Securities Exchange Act.',
            })
            .exactOptional(),
          officer_title: z
            .string()
            .meta({ description: 'Title of the officer, if the reporting owner is an officer.' })
            .exactOptional(),
          owner_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            })
            .exactOptional(),
          owner_name: z
            .string()
            .meta({ description: 'Name of the reporting owner (individual or entity).' })
            .exactOptional(),
          period_of_report: z.iso
            .date()
            .meta({
              description: 'End of the fiscal year the filing covers (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          record_type: z
            .string()
            .meta({ description: "Type of record in the filing ('transaction' or 'holding')." })
            .exactOptional(),
          remarks: z
            .string()
            .meta({ description: 'Additional remarks included in the filing.' })
            .exactOptional(),
          security_title: z
            .string()
            .meta({
              description:
                "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            })
            .exactOptional(),
          security_type: z
            .string()
            .meta({ description: "Type of security ('non_derivative' or 'derivative')." })
            .exactOptional(),
          shares_owned_following_transaction: z
            .number()
            .meta({
              description:
                'Total shares beneficially owned after the transaction, or currently held for holdings.',
            })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            })
            .exactOptional(),
          transaction_acquired_disposed: z
            .string()
            .meta({ description: "Whether shares were acquired ('A') or disposed of ('D')." })
            .exactOptional(),
          transaction_code: z
            .string()
            .meta({
              description:
                "SEC transaction code indicating the type of transaction (e.g., 'G' for gift, 'J' for other acquisition or disposition, 'A' for grant/award, 'S' for sale). Null for holdings.",
            })
            .exactOptional(),
          transaction_date: z.iso
            .date()
            .meta({
              description: 'Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.',
            })
            .exactOptional(),
          transaction_form_type: z
            .string()
            .meta({
              description:
                "Form the transaction belongs to: '5' for a Form 5 transaction, or '4' for a Form 4 transaction reported late on this Form 5. Null for holdings.",
            })
            .exactOptional(),
          transaction_price_per_share: z
            .number()
            .meta({ description: 'Price per share of the transaction in USD.' })
            .exactOptional(),
          transaction_shares: z
            .number()
            .meta({ description: 'Number of shares involved in the transaction.' })
            .exactOptional(),
          transaction_timeliness: z
            .string()
            .meta({
              description:
                "Timeliness of the transaction: 'E' (early), 'L' (late), or 'O' (on time, or not stated). Always 'O' for holdings.",
            })
            .exactOptional(),
          transaction_value: z
            .number()
            .meta({
              description:
                'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported, and for holdings.',
            })
            .exactOptional(),
          underlying_security_shares: z
            .number()
            .meta({ description: 'Number of underlying shares for derivative securities.' })
            .exactOptional(),
          underlying_security_title: z
            .string()
            .meta({ description: 'Title of the underlying security for derivative securities.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilingsVXIndexHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    form_type: z.string().exactOptional(),
    'form_type.any_of': z.string().exactOptional(),
    'form_type.gt': z.string().exactOptional(),
    'form_type.gte': z.string().exactOptional(),
    'form_type.lt': z.string().exactOptional(),
    'form_type.lte': z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accession_number: z
            .string()
            .meta({
              description:
                "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({ description: 'SEC Central Index Key (CIK) identifying the filing entity.' })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          filing_url: z
            .string()
            .meta({ description: 'Direct URL to the filing on the SEC EDGAR website.' })
            .exactOptional(),
          form_type: z
            .string()
            .meta({ description: "SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.)." })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({ description: 'Name of the company or entity that submitted the filing.' })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Stock ticker symbol for the filing entity, if available.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFilingsVXRiskFactorsHandler = defineHandler({
  query: z.object({
    filing_date: z.string().exactOptional(),
    'filing_date.any_of': z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          cik: z
            .string()
            .meta({ description: 'SEC Central Index Key (10 digits, zero-padded).' })
            .exactOptional(),
          filing_date: z
            .string()
            .meta({
              description:
                'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          primary_category: z
            .string()
            .meta({ description: 'Top-level risk category' })
            .exactOptional(),
          secondary_category: z
            .string()
            .meta({ description: 'Mid-level risk category' })
            .exactOptional(),
          supporting_text: z
            .string()
            .meta({ description: 'Snippet of text to support the given label' })
            .exactOptional(),
          tertiary_category: z
            .string()
            .meta({ description: 'Most specific risk classification' })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Stock ticker symbol for the company.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFinancialsV1BalanceSheetsHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    period_end: z.string().exactOptional(),
    'period_end.gt': z.string().exactOptional(),
    'period_end.gte': z.string().exactOptional(),
    'period_end.lt': z.string().exactOptional(),
    'period_end.lte': z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fiscal_quarter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    timeframe: z.string().exactOptional(),
    'timeframe.any_of': z.string().exactOptional(),
    'timeframe.gt': z.string().exactOptional(),
    'timeframe.gte': z.string().exactOptional(),
    'timeframe.lt': z.string().exactOptional(),
    'timeframe.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('period_end.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          accounts_payable: z
            .number()
            .meta({
              description:
                'Amounts owed to suppliers and vendors for goods and services purchased on credit.',
            })
            .exactOptional(),
          accrued_and_other_current_liabilities: z
            .number()
            .meta({
              description:
                'Current liabilities not classified elsewhere, including accrued expenses, taxes payable, and other obligations due within one year.',
            })
            .exactOptional(),
          accumulated_other_comprehensive_income: z
            .number()
            .meta({
              description:
                'Cumulative gains and losses that bypass the income statement, including foreign currency translation adjustments and unrealized gains/losses on securities.',
            })
            .exactOptional(),
          additional_paid_in_capital: z
            .number()
            .meta({
              description:
                'Amount received from shareholders in excess of the par or stated value of shares issued.',
            })
            .exactOptional(),
          cash_and_equivalents: z
            .number()
            .meta({
              description:
                'Cash on hand and short-term, highly liquid investments that are readily convertible to known amounts of cash.',
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({
              description:
                "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company's CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            })
            .exactOptional(),
          commitments_and_contingencies: z
            .number()
            .meta({
              description:
                'Disclosed amount related to contractual commitments and potential liabilities that may arise from uncertain future events.',
            })
            .exactOptional(),
          common_stock: z
            .number()
            .meta({
              description:
                'Par or stated value of common shares outstanding representing basic ownership in the company.',
            })
            .exactOptional(),
          debt_current: z
            .number()
            .meta({
              description:
                'Short-term borrowings and the current portion of long-term debt due within one year.',
            })
            .exactOptional(),
          deferred_revenue_current: z
            .number()
            .meta({
              description:
                'Customer payments received in advance for goods or services to be delivered within one year.',
            })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            })
            .exactOptional(),
          fiscal_quarter: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
            })
            .exactOptional(),
          fiscal_year: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The fiscal year for the reporting period.' })
            .exactOptional(),
          goodwill: z
            .number()
            .meta({
              description:
                'Intangible asset representing the excess of purchase price over fair value of net assets acquired in business combinations.',
            })
            .exactOptional(),
          intangible_assets_net: z
            .number()
            .meta({
              description:
                'Intangible assets other than goodwill, including patents, trademarks, and customer relationships, net of accumulated amortization.',
            })
            .exactOptional(),
          inventories: z
            .number()
            .meta({
              description:
                'Raw materials, work-in-process, and finished goods held for sale in the ordinary course of business.',
            })
            .exactOptional(),
          long_term_debt_and_capital_lease_obligations: z
            .number()
            .meta({
              description:
                'Long-term borrowings and capital lease obligations with maturities greater than one year.',
            })
            .exactOptional(),
          noncontrolling_interest: z
            .number()
            .meta({
              description:
                "Equity in consolidated subsidiaries not owned by the parent company, representing minority shareholders' ownership.",
            })
            .exactOptional(),
          other_assets: z
            .number()
            .meta({
              description:
                'Non-current assets not classified elsewhere, including long-term investments, deferred tax assets, and other long-term assets.',
            })
            .exactOptional(),
          other_current_assets: z
            .number()
            .meta({
              description:
                'Current assets not classified elsewhere, including prepaid expenses, taxes receivable, and other assets expected to be converted to cash within one year.',
            })
            .exactOptional(),
          other_equity: z
            .number()
            .meta({
              description: "Equity components not classified elsewhere in shareholders' equity.",
            })
            .exactOptional(),
          other_noncurrent_liabilities: z
            .number()
            .meta({
              description:
                'Non-current liabilities not classified elsewhere, including deferred tax liabilities, pension obligations, and other long-term liabilities.',
            })
            .exactOptional(),
          period_end: z.iso
            .date()
            .meta({
              description:
                'The last date of the reporting period, representing the specific point in time when the balance sheet snapshot was taken.',
            })
            .exactOptional(),
          preferred_stock: z
            .number()
            .meta({
              description:
                'Par or stated value of preferred shares outstanding with preferential rights over common stock.',
            })
            .exactOptional(),
          property_plant_equipment_net: z
            .number()
            .meta({
              description:
                'Tangible fixed assets used in operations, reported net of accumulated depreciation.',
            })
            .exactOptional(),
          receivables: z
            .number()
            .meta({
              description:
                'Amounts owed to the company by customers and other parties, primarily accounts receivable, net of allowances for doubtful accounts.',
            })
            .exactOptional(),
          retained_earnings_deficit: z
            .number()
            .meta({
              description:
                'Cumulative net income earned by the company less dividends paid to shareholders since inception.',
            })
            .exactOptional(),
          short_term_investments: z
            .number()
            .meta({
              description:
                'Marketable securities and other investments with maturities of one year or less that are not classified as cash equivalents.',
            })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            })
            .exactOptional(),
          timeframe: z
            .string()
            .meta({
              description: 'The reporting period type. Possible values include: quarterly, annual.',
            }),
          total_assets: z
            .number()
            .meta({
              description:
                'Sum of all current and non-current assets representing everything the company owns or controls.',
            })
            .exactOptional(),
          total_current_assets: z
            .number()
            .meta({
              description:
                'Sum of all current assets expected to be converted to cash, sold, or consumed within one year.',
            })
            .exactOptional(),
          total_current_liabilities: z
            .number()
            .meta({ description: 'Sum of all liabilities expected to be settled within one year.' })
            .exactOptional(),
          total_equity: z
            .number()
            .meta({
              description:
                "Sum of all equity components representing shareholders' total ownership interest in the company.",
            })
            .exactOptional(),
          total_equity_attributable_to_parent: z
            .number()
            .meta({
              description:
                "Total shareholders' equity attributable to the parent company, excluding noncontrolling interests.",
            })
            .exactOptional(),
          total_liabilities: z
            .number()
            .meta({
              description:
                'Sum of all current and non-current liabilities representing everything the company owes.',
            })
            .exactOptional(),
          total_liabilities_and_equity: z
            .number()
            .meta({
              description:
                'Sum of total liabilities and total equity, which should equal total assets per the fundamental accounting equation.',
            })
            .exactOptional(),
          treasury_stock: z
            .number()
            .meta({
              description:
                "Cost of the company's own shares that have been repurchased and are held in treasury, typically reported as a negative value.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFinancialsV1CashFlowStatementsHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    period_end: z.string().exactOptional(),
    'period_end.gt': z.string().exactOptional(),
    'period_end.gte': z.string().exactOptional(),
    'period_end.lt': z.string().exactOptional(),
    'period_end.lte': z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fiscal_quarter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    timeframe: z.string().exactOptional(),
    'timeframe.any_of': z.string().exactOptional(),
    'timeframe.gt': z.string().exactOptional(),
    'timeframe.gte': z.string().exactOptional(),
    'timeframe.lt': z.string().exactOptional(),
    'timeframe.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('period_end.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          cash_from_operating_activities_continuing_operations: z
            .number()
            .meta({
              description:
                'Cash generated from continuing business operations before discontinued operations.',
            })
            .exactOptional(),
          change_in_cash_and_equivalents: z
            .number()
            .meta({
              description:
                'Net change in cash and cash equivalents during the period, representing the sum of operating, investing, and financing cash flows plus currency effects.',
            })
            .exactOptional(),
          change_in_other_operating_assets_and_liabilities_net: z
            .number()
            .meta({
              description:
                'Net change in working capital components including accounts receivable, inventory, accounts payable, and other operating items.',
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({
              description:
                "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            })
            .exactOptional(),
          depreciation_depletion_and_amortization: z
            .number()
            .meta({
              description:
                'Non-cash charges for the reduction in value of tangible and intangible assets over time.',
            })
            .exactOptional(),
          dividends: z
            .number()
            .meta({
              description:
                'Cash payments to shareholders in the form of dividends, typically reported as negative values.',
            })
            .exactOptional(),
          effect_of_currency_exchange_rate: z
            .number()
            .meta({
              description:
                'Impact of foreign exchange rate changes on cash and cash equivalents denominated in foreign currencies.',
            })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            })
            .exactOptional(),
          fiscal_quarter: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
            })
            .exactOptional(),
          fiscal_year: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The fiscal year for the reporting period.' })
            .exactOptional(),
          income_loss_from_discontinued_operations: z
            .number()
            .meta({
              description:
                'After-tax income or loss from business operations that have been discontinued.',
            })
            .exactOptional(),
          long_term_debt_issuances_repayments: z
            .number()
            .meta({
              description: 'Net cash flows from issuing or repaying long-term debt obligations.',
            })
            .exactOptional(),
          net_cash_from_financing_activities: z
            .number()
            .meta({
              description:
                'Total cash generated or used by financing activities, including debt issuance, debt repayment, dividends, and share transactions.',
            })
            .exactOptional(),
          net_cash_from_financing_activities_continuing_operations: z
            .number()
            .meta({
              description:
                'Cash flows from financing activities of continuing operations before discontinued operations.',
            })
            .exactOptional(),
          net_cash_from_financing_activities_discontinued_operations: z
            .number()
            .meta({
              description:
                'Cash flows from financing activities of discontinued business segments.',
            })
            .exactOptional(),
          net_cash_from_investing_activities: z
            .number()
            .meta({
              description:
                'Total cash generated or used by investing activities, including capital expenditures, acquisitions, and asset sales.',
            })
            .exactOptional(),
          net_cash_from_investing_activities_continuing_operations: z
            .number()
            .meta({
              description:
                'Cash flows from investing activities of continuing operations before discontinued operations.',
            })
            .exactOptional(),
          net_cash_from_investing_activities_discontinued_operations: z
            .number()
            .meta({
              description:
                'Cash flows from investing activities of discontinued business segments.',
            })
            .exactOptional(),
          net_cash_from_operating_activities: z
            .number()
            .meta({
              description:
                'Total cash generated or used by operating activities, representing cash flow from core business operations.',
            })
            .exactOptional(),
          net_cash_from_operating_activities_discontinued_operations: z
            .number()
            .meta({
              description:
                'Cash flows from operating activities of discontinued business segments.',
            })
            .exactOptional(),
          net_income: z
            .number()
            .meta({
              description:
                'Net income used as the starting point for operating cash flow calculations.',
            })
            .exactOptional(),
          noncontrolling_interests: z
            .number()
            .meta({
              description:
                'Cash flows related to minority shareholders in consolidated subsidiaries.',
            })
            .exactOptional(),
          other_cash_adjustments: z
            .number()
            .meta({
              description:
                'Other miscellaneous adjustments to cash flows not classified elsewhere.',
            })
            .exactOptional(),
          other_financing_activities: z
            .number()
            .meta({
              description:
                'Cash flows from financing activities not classified elsewhere, including share repurchases and other equity transactions.',
            })
            .exactOptional(),
          other_investing_activities: z
            .number()
            .meta({
              description:
                'Cash flows from investing activities not classified elsewhere, including acquisitions, divestitures, and investments.',
            })
            .exactOptional(),
          other_operating_activities: z
            .number()
            .meta({
              description:
                'Other adjustments to reconcile net income to operating cash flow not classified elsewhere.',
            })
            .exactOptional(),
          period_end: z.iso
            .date()
            .meta({
              description: 'The last date of the reporting period (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          purchase_of_property_plant_and_equipment: z
            .number()
            .meta({
              description:
                'Cash outflows for capital expenditures on fixed assets, typically reported as negative values.',
            })
            .exactOptional(),
          sale_of_property_plant_and_equipment: z
            .number()
            .meta({
              description:
                'Cash inflows from disposing of fixed assets, typically reported as positive values.',
            })
            .exactOptional(),
          short_term_debt_issuances_repayments: z
            .number()
            .meta({
              description: 'Net cash flows from issuing or repaying short-term debt obligations.',
            })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            })
            .exactOptional(),
          timeframe: z
            .string()
            .meta({
              description:
                'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFinancialsV1IncomeStatementsHandler = defineHandler({
  query: z.object({
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    period_end: z.string().exactOptional(),
    'period_end.gt': z.string().exactOptional(),
    'period_end.gte': z.string().exactOptional(),
    'period_end.lt': z.string().exactOptional(),
    'period_end.lte': z.string().exactOptional(),
    filing_date: z.string().exactOptional(),
    'filing_date.gt': z.string().exactOptional(),
    'filing_date.gte': z.string().exactOptional(),
    'filing_date.lt': z.string().exactOptional(),
    'filing_date.lte': z.string().exactOptional(),
    fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fiscal_quarter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'fiscal_quarter.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    timeframe: z.string().exactOptional(),
    'timeframe.any_of': z.string().exactOptional(),
    'timeframe.gt': z.string().exactOptional(),
    'timeframe.gte': z.string().exactOptional(),
    'timeframe.lt': z.string().exactOptional(),
    'timeframe.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('period_end.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          basic_earnings_per_share: z
            .number()
            .meta({
              description:
                'Earnings per share calculated using the weighted average number of basic shares outstanding. For TTM records, recalculated as TTM net income divided by average basic shares outstanding over the four quarters.',
            })
            .exactOptional(),
          basic_shares_outstanding: z
            .number()
            .meta({
              description:
                'Weighted average number of common shares outstanding during the period, used in basic EPS calculation. For TTM records, represents the average over the four most recent quarters.',
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({
              description:
                "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            })
            .exactOptional(),
          consolidated_net_income_loss: z
            .number()
            .meta({
              description:
                'Total net income or loss for the consolidated entity including all subsidiaries.',
            })
            .exactOptional(),
          cost_of_revenue: z
            .number()
            .meta({
              description:
                'Direct costs attributable to the production of goods or services sold, also known as cost of goods sold (COGS).',
            })
            .exactOptional(),
          depreciation_depletion_amortization: z
            .number()
            .meta({
              description:
                'Non-cash expenses representing the allocation of asset costs over their useful lives.',
            })
            .exactOptional(),
          diluted_earnings_per_share: z
            .number()
            .meta({
              description:
                'Earnings per share calculated using diluted shares outstanding, including the effect of potentially dilutive securities. For TTM records, recalculated as TTM net income divided by average diluted shares outstanding over the four quarters.',
            })
            .exactOptional(),
          diluted_shares_outstanding: z
            .number()
            .meta({
              description:
                'Weighted average number of shares outstanding including the dilutive effect of stock options, warrants, and convertible securities. For TTM records, represents the average over the four most recent quarters.',
            })
            .exactOptional(),
          discontinued_operations: z
            .number()
            .meta({
              description:
                'After-tax results from business segments that have been or will be disposed of.',
            })
            .exactOptional(),
          ebitda: z
            .number()
            .meta({
              description:
                'Earnings before interest, taxes, depreciation, and amortization, a measure of operating performance.',
            })
            .exactOptional(),
          equity_in_affiliates: z
            .number()
            .meta({
              description:
                "The company's share of income or losses from equity method investments in affiliated companies.",
            })
            .exactOptional(),
          extraordinary_items: z
            .number()
            .meta({
              description:
                'Unusual and infrequent gains or losses that are both unusual in nature and infrequent in occurrence.',
            })
            .exactOptional(),
          filing_date: z.iso
            .date()
            .meta({
              description:
                "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            })
            .exactOptional(),
          fiscal_quarter: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
            })
            .exactOptional(),
          fiscal_year: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The fiscal year for the reporting period.' })
            .exactOptional(),
          gross_profit: z
            .number()
            .meta({
              description:
                'Revenue minus cost of revenue, representing profit before operating expenses.',
            })
            .exactOptional(),
          income_before_income_taxes: z
            .number()
            .meta({
              description:
                'Pre-tax income calculated as operating income plus total other income/expense.',
            })
            .exactOptional(),
          income_taxes: z
            .number()
            .meta({ description: 'Income tax expense or benefit for the period.' })
            .exactOptional(),
          interest_expense: z
            .number()
            .meta({
              description:
                'Cost of borrowed funds, including interest on debt and other financing obligations.',
            })
            .exactOptional(),
          interest_income: z
            .number()
            .meta({
              description: 'Income earned from interest-bearing investments and cash equivalents.',
            })
            .exactOptional(),
          net_income_loss_attributable_common_shareholders: z
            .number()
            .meta({
              description:
                'Net income or loss available to common shareholders after preferred dividends and noncontrolling interests.',
            })
            .exactOptional(),
          noncontrolling_interest: z
            .number()
            .meta({
              description:
                'The portion of net income attributable to minority shareholders in consolidated subsidiaries.',
            })
            .exactOptional(),
          operating_income: z
            .number()
            .meta({
              description:
                'Income from operations calculated as gross profit minus total operating expenses, excluding non-operating items.',
            })
            .exactOptional(),
          other_income_expense: z
            .number()
            .meta({
              description:
                "Non-operating income and expenses not related to the company's core business operations.",
            })
            .exactOptional(),
          other_operating_expenses: z
            .number()
            .meta({
              description: 'Operating expenses not classified in the main expense categories.',
            })
            .exactOptional(),
          period_end: z.iso
            .date()
            .meta({
              description: 'The last date of the reporting period (formatted as YYYY-MM-DD).',
            })
            .exactOptional(),
          preferred_stock_dividends_declared: z
            .number()
            .meta({ description: 'Dividends declared on preferred stock during the period.' })
            .exactOptional(),
          research_development: z
            .number()
            .meta({
              description:
                'Expenses incurred for research and development activities to create new products or improve existing ones.',
            })
            .exactOptional(),
          revenue: z
            .number()
            .meta({
              description:
                "Total revenue or net sales for the period, representing the company's gross income from operations.",
            })
            .exactOptional(),
          selling_general_administrative: z
            .number()
            .meta({
              description:
                'Expenses related to selling products and general administrative costs not directly tied to production.',
            })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            })
            .exactOptional(),
          timeframe: z
            .string()
            .meta({
              description:
                'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
            })
            .exactOptional(),
          total_operating_expenses: z
            .number()
            .meta({
              description:
                'Sum of all operating expenses including cost of revenue, SG&A, R&D, depreciation, and other operating expenses.',
            })
            .exactOptional(),
          total_other_income_expense: z
            .number()
            .meta({
              description:
                'Net total of all non-operating income and expenses including interest income, interest expense, and other items.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksFinancialsV1RatiosHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    cik: z.string().exactOptional(),
    'cik.any_of': z.string().exactOptional(),
    'cik.gt': z.string().exactOptional(),
    'cik.gte': z.string().exactOptional(),
    'cik.lt': z.string().exactOptional(),
    'cik.lte': z.string().exactOptional(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    average_volume: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'average_volume.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'average_volume.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'average_volume.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'average_volume.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    market_cap: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'market_cap.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'market_cap.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'market_cap.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'market_cap.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    earnings_per_share: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'earnings_per_share.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'earnings_per_share.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'earnings_per_share.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'earnings_per_share.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price_to_earnings: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_earnings.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_earnings.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_earnings.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_earnings.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price_to_book: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_book.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_book.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_book.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_book.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price_to_sales: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_sales.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_sales.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_sales.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_sales.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price_to_cash_flow: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_cash_flow.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_cash_flow.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_cash_flow.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_cash_flow.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price_to_free_cash_flow: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_free_cash_flow.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_free_cash_flow.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_free_cash_flow.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price_to_free_cash_flow.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    dividend_yield: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'dividend_yield.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'dividend_yield.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'dividend_yield.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'dividend_yield.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    return_on_assets: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_assets.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_assets.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_assets.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_assets.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    return_on_equity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_equity.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_equity.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_equity.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'return_on_equity.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    debt_to_equity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'debt_to_equity.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'debt_to_equity.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'debt_to_equity.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'debt_to_equity.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    current: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'current.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'current.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'current.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'current.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quick: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quick.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quick.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quick.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'quick.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cash: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'cash.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'cash.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'cash.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'cash.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    ev_to_sales: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_sales.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_sales.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_sales.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_sales.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    ev_to_ebitda: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_ebitda.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_ebitda.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_ebitda.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'ev_to_ebitda.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    enterprise_value: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'enterprise_value.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'enterprise_value.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'enterprise_value.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'enterprise_value.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    free_cash_flow: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_cash_flow.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_cash_flow.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_cash_flow.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_cash_flow.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          average_volume: z
            .number()
            .meta({
              description:
                'Average trading volume over the last 30 trading days, providing context for liquidity.',
            })
            .exactOptional(),
          cash: z
            .number()
            .meta({
              description:
                'Cash ratio, calculated as cash and cash equivalents divided by current liabilities, measuring the most liquid form of liquidity coverage.',
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({
              description:
                'Central Index Key (CIK) number assigned by the SEC to identify the company.',
            })
            .exactOptional(),
          current: z
            .number()
            .meta({
              description:
                'Current ratio, calculated as total current assets divided by total current liabilities, measuring short-term liquidity.',
            })
            .exactOptional(),
          date: z
            .string()
            .meta({
              description:
                'Date for which the ratios are calculated, representing the trading date with available price data.',
            }),
          debt_to_equity: z
            .number()
            .meta({
              description:
                "Debt-to-equity ratio, calculated as total debt (current debt plus long-term debt) divided by total shareholders' equity, measuring financial leverage.",
            })
            .exactOptional(),
          dividend_yield: z
            .number()
            .meta({
              description:
                'Dividend yield, calculated as annual dividends per share divided by stock price, measuring the income return on investment.',
            })
            .exactOptional(),
          earnings_per_share: z
            .number()
            .meta({
              description:
                'Earnings per share, calculated as trailing twelve months (TTM) net income available to common shareholders divided by point-in-time shares outstanding as of the price date, assuming all shares of other share classes are converted to this share class. This is not weighted average basic or diluted shares outstanding, so this value will not match the reported basic or diluted EPS on the income statements endpoint.',
            })
            .exactOptional(),
          enterprise_value: z
            .number()
            .meta({
              description:
                'Enterprise value, calculated as market capitalization plus total debt minus cash and cash equivalents, representing total company value.',
            })
            .exactOptional(),
          ev_to_ebitda: z
            .number()
            .meta({
              description:
                'Enterprise value to EBITDA ratio, calculated as enterprise value divided by EBITDA, measuring company valuation relative to earnings before interest, taxes, depreciation, and amortization.',
            })
            .exactOptional(),
          ev_to_sales: z
            .number()
            .meta({
              description:
                'Enterprise value to sales ratio, calculated as enterprise value divided by revenue, measuring company valuation relative to sales.',
            })
            .exactOptional(),
          free_cash_flow: z
            .number()
            .meta({
              description:
                'Free cash flow, calculated as operating cash flow minus capital expenditures (purchase of property, plant, and equipment).',
            })
            .exactOptional(),
          market_cap: z
            .number()
            .meta({
              description:
                'Market capitalization, calculated as stock price multiplied by total shares outstanding.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({
              description:
                'Stock price used in ratio calculations, typically the closing price for the given date.',
            }),
          price_to_book: z
            .number()
            .meta({
              description:
                'Price-to-book ratio, calculated as stock price divided by book value per share, comparing market value to book value.',
            })
            .exactOptional(),
          price_to_cash_flow: z
            .number()
            .meta({
              description:
                'Price-to-cash-flow ratio, calculated as stock price divided by operating cash flow per share. Only calculated when operating cash flow per share is positive.',
            })
            .exactOptional(),
          price_to_earnings: z
            .number()
            .meta({
              description:
                'Price-to-earnings ratio, calculated as stock price divided by earnings per share. Only calculated when earnings per share is positive.',
            })
            .exactOptional(),
          price_to_free_cash_flow: z
            .number()
            .meta({
              description:
                'Price-to-free-cash-flow ratio, calculated as stock price divided by free cash flow per share. Only calculated when free cash flow per share is positive.',
            })
            .exactOptional(),
          price_to_sales: z
            .number()
            .meta({
              description:
                'Price-to-sales ratio, calculated as stock price divided by revenue per share, measuring valuation relative to sales.',
            })
            .exactOptional(),
          quick: z
            .number()
            .meta({
              description:
                'Quick ratio (acid-test ratio), calculated as (current assets minus inventories) divided by current liabilities, measuring immediate liquidity.',
            })
            .exactOptional(),
          return_on_assets: z
            .number()
            .meta({
              description:
                'Return on assets ratio, calculated as net income divided by total assets, measuring how efficiently a company uses its assets to generate profit.',
            })
            .exactOptional(),
          return_on_equity: z
            .number()
            .meta({
              description:
                "Return on equity ratio, calculated as net income divided by total shareholders' equity, measuring profitability relative to shareholders' equity.",
            })
            .exactOptional(),
          ticker: z.string().meta({ description: 'Stock ticker symbol for the company.' }),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksInsidersVXActivityHandler = defineHandler({
  query: z.object({
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    issuer_cik: z.string().exactOptional(),
    'issuer_cik.any_of': z.string().exactOptional(),
    transaction_date: z.string().exactOptional(),
    'transaction_date.gt': z.string().exactOptional(),
    'transaction_date.gte': z.string().exactOptional(),
    'transaction_date.lt': z.string().exactOptional(),
    'transaction_date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('transaction_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          issuer_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({ description: 'Name of the issuer company as reported in the filings.' })
            .exactOptional(),
          last_filing_date: z.iso
            .date()
            .meta({
              description:
                'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
            })
            .exactOptional(),
          net_shares: z.number().meta({ description: 'Shares purchased minus shares sold.' }),
          net_value: z.number().meta({ description: 'Value purchased minus value sold in USD.' }),
          planned_purchase_value: z
            .number()
            .meta({
              description:
                'Value of shares purchased under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
            }),
          planned_sale_value: z
            .number()
            .meta({
              description:
                'Value of shares sold under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
            }),
          purchase_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of open-market purchase transactions.' }),
          purchase_shares: z.number().meta({ description: 'Shares purchased.' }),
          purchase_value: z.number().meta({ description: 'Value of shares purchased in USD.' }),
          purchaser_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of distinct insiders who purchased.' }),
          sale_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of open-market sale transactions.' }),
          sale_shares: z.number().meta({ description: 'Shares sold.' }),
          sale_value: z.number().meta({ description: 'Value of shares sold in USD.' }),
          seller_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of distinct insiders who sold.' }),
          tickers: z
            .array(z.string())
            .meta({
              description:
                'Ticker symbols of the issuer as of the transaction date. Multiple symbols may indicate different share classes; the totals cover the issuer, not each ticker.',
            })
            .exactOptional(),
          transaction_date: z.iso
            .date()
            .meta({ description: 'Date of the transactions (formatted as YYYY-MM-DD).' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksInsidersVXHoldingsHandler = defineHandler({
  query: z.object({
    tickers: z.string().exactOptional(),
    'tickers.all_of': z.string().exactOptional(),
    'tickers.any_of': z.string().exactOptional(),
    issuer_cik: z.string().exactOptional(),
    'issuer_cik.any_of': z.string().exactOptional(),
    owner_cik: z.string().exactOptional(),
    'owner_cik.any_of': z.string().exactOptional(),
    last_filing_date: z.string().exactOptional(),
    'last_filing_date.gt': z.string().exactOptional(),
    'last_filing_date.gte': z.string().exactOptional(),
    'last_filing_date.lt': z.string().exactOptional(),
    'last_filing_date.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('last_filing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          filing_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'Number of Form 3, 4, and 5 filings by the owner for this issuer.',
            }),
          first_filing_date: z.iso
            .date()
            .meta({
              description:
                "Date of the owner's first Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD). Filings begin in 2003.",
            })
            .exactOptional(),
          issuer_cik: z
            .string()
            .meta({
              description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({
              description: 'Name of the issuer company as reported in the most recent filing.',
            })
            .exactOptional(),
          last_filing_date: z.iso
            .date()
            .meta({
              description:
                "Date of the owner's most recent Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD).",
            })
            .exactOptional(),
          officer_title: z
            .string()
            .meta({
              description:
                'Title of the officer in the most recent filing, if the reporting owner is an officer.',
            })
            .exactOptional(),
          oldest_position_date: z.iso
            .date()
            .meta({
              description:
                'Earliest as_of_date among the summed positions (formatted as YYYY-MM-DD). A date far behind last_filing_date means at least one position has not been restated recently and may be stale.',
            })
            .exactOptional(),
          owner_cik: z
            .string()
            .meta({
              description:
                'SEC Central Index Key of the reporting owner (10 digits, zero-padded). Stable across issuers and years; use it to follow a person through the Form 3, 4, and 5 endpoints.',
            })
            .exactOptional(),
          owner_name: z
            .string()
            .meta({
              description:
                'Name of the reporting owner (individual or entity) as reported in the most recent filing.',
            })
            .exactOptional(),
          ownership_pct: z
            .number()
            .meta({
              description:
                "shares_owned as a percentage of the issuer's shares outstanding (largest share class) as of last_filing_date. Absent when shares outstanding is not available for the issuer.",
            })
            .exactOptional(),
          position_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Number of positions summed into shares_owned: one for direct holdings plus one per indirect vehicle.',
            })
            .exactOptional(),
          roles: z
            .array(z.string())
            .meta({
              description:
                'Relationships of the reporting owner to the issuer in the most recent filing. Possible values: director, officer, ten_percent_owner, other.',
            })
            .exactOptional(),
          shares_owned: z
            .number()
            .meta({
              description:
                "Shares of the issuer's non-derivative securities the owner holds: the sum of the latest reported balance of each position (direct, and each indirect vehicle) across their Form 3, 4, and 5 filings. As filed, not adjusted for splits. Unexercised options and other derivative securities are not included. Absent when the owner has never reported a share balance.",
            })
            .exactOptional(),
          shares_owned_direct: z
            .number()
            .meta({ description: "Shares held directly, in the owner's own name." })
            .exactOptional(),
          shares_owned_indirect: z
            .number()
            .meta({
              description:
                'Shares held indirectly through trusts, LLCs, family members, and other vehicles.',
            })
            .exactOptional(),
          tickers: z
            .array(z.string())
            .meta({
              description:
                "Ticker symbols of the issuer as of the owner's most recent filing. Multiple symbols may indicate different share classes.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksTaxonomiesVXDisclosuresHandler = defineHandler({
  query: z.object({
    taxonomy: z.string().exactOptional(),
    'taxonomy.any_of': z.string().exactOptional(),
    'taxonomy.gt': z.string().exactOptional(),
    'taxonomy.gte': z.string().exactOptional(),
    'taxonomy.lt': z.string().exactOptional(),
    'taxonomy.lte': z.string().exactOptional(),
    primary_category: z.string().exactOptional(),
    'primary_category.any_of': z.string().exactOptional(),
    'primary_category.gt': z.string().exactOptional(),
    'primary_category.gte': z.string().exactOptional(),
    'primary_category.lt': z.string().exactOptional(),
    'primary_category.lte': z.string().exactOptional(),
    secondary_category: z.string().exactOptional(),
    'secondary_category.any_of': z.string().exactOptional(),
    'secondary_category.gt': z.string().exactOptional(),
    'secondary_category.gte': z.string().exactOptional(),
    'secondary_category.lt': z.string().exactOptional(),
    'secondary_category.lte': z.string().exactOptional(),
    tertiary_category: z.string().exactOptional(),
    'tertiary_category.any_of': z.string().exactOptional(),
    'tertiary_category.gt': z.string().exactOptional(),
    'tertiary_category.gte': z.string().exactOptional(),
    'tertiary_category.lt': z.string().exactOptional(),
    'tertiary_category.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(200)
      .exactOptional(),
    sort: z.string().default('taxonomy.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          description: z
            .string()
            .meta({
              description:
                'Detailed explanation of what the disclosure category covers, including typical examples.',
            })
            .exactOptional(),
          primary_category: z
            .string()
            .meta({ description: 'Top-level disclosure category.' })
            .exactOptional(),
          secondary_category: z
            .string()
            .meta({ description: 'Mid-level disclosure category.' })
            .exactOptional(),
          taxonomy: z
            .string()
            .meta({
              description: "Taxonomy version that defines this classification (e.g., '1.0').",
            }),
          tertiary_category: z
            .string()
            .meta({ description: 'Most specific disclosure category.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksTaxonomiesVXRiskFactorsHandler = defineHandler({
  query: z.object({
    taxonomy: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'taxonomy.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'taxonomy.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'taxonomy.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'taxonomy.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    primary_category: z.string().exactOptional(),
    'primary_category.any_of': z.string().exactOptional(),
    'primary_category.gt': z.string().exactOptional(),
    'primary_category.gte': z.string().exactOptional(),
    'primary_category.lt': z.string().exactOptional(),
    'primary_category.lte': z.string().exactOptional(),
    secondary_category: z.string().exactOptional(),
    'secondary_category.any_of': z.string().exactOptional(),
    'secondary_category.gt': z.string().exactOptional(),
    'secondary_category.gte': z.string().exactOptional(),
    'secondary_category.lt': z.string().exactOptional(),
    'secondary_category.lte': z.string().exactOptional(),
    tertiary_category: z.string().exactOptional(),
    'tertiary_category.any_of': z.string().exactOptional(),
    'tertiary_category.gt': z.string().exactOptional(),
    'tertiary_category.gte': z.string().exactOptional(),
    'tertiary_category.lt': z.string().exactOptional(),
    'tertiary_category.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(200)
      .exactOptional(),
    sort: z.string().default('taxonomy.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          description: z
            .string()
            .meta({
              description:
                'Detailed explanation of what this risk category encompasses, including specific examples and potential impacts',
            })
            .exactOptional(),
          primary_category: z
            .string()
            .meta({ description: 'Top-level risk category' })
            .exactOptional(),
          secondary_category: z
            .string()
            .meta({ description: 'Mid-level risk category' })
            .exactOptional(),
          taxonomy: z
            .number()
            .meta({ description: "Version identifier (e.g., '1.0', '1.1') for the taxonomy" }),
          tertiary_category: z
            .string()
            .meta({ description: 'Most specific risk classification' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksV1DividendsHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    ex_dividend_date: z.string().exactOptional(),
    'ex_dividend_date.gt': z.string().exactOptional(),
    'ex_dividend_date.gte': z.string().exactOptional(),
    'ex_dividend_date.lt': z.string().exactOptional(),
    'ex_dividend_date.lte': z.string().exactOptional(),
    frequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'frequency.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'frequency.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'frequency.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'frequency.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    distribution_type: z
      .enum(['recurring', 'special', 'supplemental', 'irregular', 'unknown'])
      .exactOptional(),
    'distribution_type.any_of': z
      .enum(['recurring', 'special', 'supplemental', 'irregular', 'unknown'])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          cash_amount: z
            .number()
            .meta({ description: 'Original dividend amount per share in the specified currency' })
            .exactOptional(),
          currency: z
            .string()
            .meta({ description: 'Currency code for the dividend payment (e.g., USD, CAD)' })
            .exactOptional(),
          declaration_date: z.iso
            .date()
            .meta({ description: 'Date when the company officially announced the dividend' })
            .exactOptional(),
          distribution_type: z
            .string()
            .meta({
              description:
                "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
            }),
          ex_dividend_date: z.iso
            .date()
            .meta({ description: 'Date when the stock begins trading without the dividend value' })
            .exactOptional(),
          frequency: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                "How many times per year this dividend is expected to occur. A value of 0 means the distribution is non-recurring or irregular (e.g., special, supplemental, or a one-off dividend). Other possible values include 1 (annual), 2 (semi-annual), 3 (trimester), 4 (quarterly), 12 (monthly), 24 (bi-monthly), 52 (weekly), 104 (bi-weekly), and 365 (daily) depending on the issuer's declared or inferred payout cadence.",
            })
            .exactOptional(),
          historical_adjustment_factor: z
            .number()
            .meta({
              description:
                "Cumulative adjustment factor used to offset dividend effects on historical prices. To adjust a historical price for dividends: for a price on date D, find the first dividend whose `ex_dividend_date` is after date D and multiply the price by that dividend's `historical_adjustment_factor`.",
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Unique identifier for each dividend record' })
            .exactOptional(),
          pay_date: z.iso
            .date()
            .meta({ description: 'Date when the dividend payment is distributed to shareholders' })
            .exactOptional(),
          record_date: z.iso
            .date()
            .meta({
              description:
                'Date when shareholders must be on record to be eligible for the dividend payment',
            })
            .exactOptional(),
          split_adjusted_cash_amount: z
            .number()
            .meta({
              description:
                'Dividend amount adjusted for stock splits that occurred after the dividend was paid, expressed on a current share basis',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Stock symbol for the company issuing the dividend' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksV1ExchangesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          acronym: z
            .string()
            .meta({ description: 'Short acronym or abbreviation (may be null for some venues).' })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Numeric identifier for the trading venue or exchange.' }),
          locale: z.string().meta({ description: 'Geographic location code.' }),
          mic: z
            .string()
            .meta({
              description:
                'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the market (may be empty for some venues).',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Full official name of the exchange, trading venue, or reporting facility.',
            }),
          operating_mic: z
            .string()
            .meta({
              description:
                'Operating Market Identifier Code - identifies the specific operating entity or parent organization.',
            })
            .exactOptional(),
          participant_id: z
            .string()
            .meta({
              description:
                'Single-character participant identifier used in market data feeds and trade reporting.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                "Type of trading venue: 'exchange' for stock exchanges, 'TRF' for Trade Reporting Facilities, 'SIP' for Securities Information Processors, 'ORF' for OTC Reporting Facility.",
            }),
          url: z
            .string()
            .meta({ description: 'Official website URL of the organization operating the venue.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksV1ShortInterestHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    days_to_cover: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'days_to_cover.any_of': z.string().exactOptional(),
    'days_to_cover.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'days_to_cover.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'days_to_cover.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'days_to_cover.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    settlement_date: z.string().exactOptional(),
    'settlement_date.any_of': z.string().exactOptional(),
    'settlement_date.gt': z.string().exactOptional(),
    'settlement_date.gte': z.string().exactOptional(),
    'settlement_date.lt': z.string().exactOptional(),
    'settlement_date.lte': z.string().exactOptional(),
    avg_daily_volume: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'avg_daily_volume.any_of': z.string().exactOptional(),
    'avg_daily_volume.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'avg_daily_volume.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'avg_daily_volume.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'avg_daily_volume.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          avg_daily_volume: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The average daily trading volume for the stock over a specified period, typically used to contextualize short interest.',
            }),
          days_to_cover: z
            .number()
            .meta({
              description:
                'Calculated as short_interest divided by avg_daily_volume, representing the estimated number of days it would take to cover all short positions based on average trading volume.',
            }),
          settlement_date: z
            .string()
            .meta({
              description:
                'The date (formatted as YYYY-MM-DD) on which the short interest data is considered settled, typically based on exchange reporting schedules.',
            }),
          short_interest: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The total number of shares that have been sold short but have not yet been covered or closed out.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The primary ticker symbol for the stock.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksV1ShortVolumeHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    short_volume_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'short_volume_ratio.any_of': z.string().exactOptional(),
    'short_volume_ratio.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'short_volume_ratio.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'short_volume_ratio.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'short_volume_ratio.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          adf_short_volume: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Short volume reported via the Alternative Display Facility (ADF), excluding exempt volume.',
            })
            .exactOptional(),
          adf_short_volume_exempt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Short volume reported via ADF that was marked as exempt.' })
            .exactOptional(),
          date: z
            .string()
            .meta({ description: 'The date of trade activity reported in the format YYYY-MM-DD' }),
          exempt_volume: z
            .number()
            .meta({
              description: 'Portion of short volume that was marked as exempt from regulation SHO.',
            })
            .exactOptional(),
          nasdaq_carteret_short_volume: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                "Short volume reported from Nasdaq's Carteret facility, excluding exempt volume.",
            })
            .exactOptional(),
          nasdaq_carteret_short_volume_exempt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Short volume from Nasdaq Carteret that was marked as exempt.' })
            .exactOptional(),
          nasdaq_chicago_short_volume: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                "Short volume reported from Nasdaq's Chicago facility, excluding exempt volume.",
            })
            .exactOptional(),
          nasdaq_chicago_short_volume_exempt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Short volume from Nasdaq Chicago that was marked as exempt.' })
            .exactOptional(),
          non_exempt_volume: z
            .number()
            .meta({
              description:
                'Portion of short volume that was not exempt from regulation SHO (i.e., short_volume - exempt_volume).',
            })
            .exactOptional(),
          nyse_short_volume: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'Short volume reported from NYSE facilities, excluding exempt volume.',
            })
            .exactOptional(),
          nyse_short_volume_exempt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Short volume from NYSE facilities that was marked as exempt.' })
            .exactOptional(),
          short_volume: z
            .number()
            .meta({
              description:
                'Total number of shares sold short across all venues for the ticker on the given date.',
            })
            .exactOptional(),
          short_volume_ratio: z
            .float32()
            .meta({
              description:
                'The percentage of total volume that was sold short. Calculated as (short_volume / total_volume) * 100.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The primary ticker symbol for the stock.' })
            .exactOptional(),
          total_volume: z
            .number()
            .meta({
              description:
                'Total reported volume across all venues for the ticker on the given date.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksV1SplitsHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    execution_date: z.string().exactOptional(),
    'execution_date.gt': z.string().exactOptional(),
    'execution_date.gte': z.string().exactOptional(),
    'execution_date.lt': z.string().exactOptional(),
    'execution_date.lte': z.string().exactOptional(),
    adjustment_type: z.enum(['forward_split', 'reverse_split', 'stock_dividend']).exactOptional(),
    'adjustment_type.any_of': z
      .enum(['forward_split', 'reverse_split', 'stock_dividend'])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('execution_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          adjustment_type: z
            .string()
            .meta({
              description:
                'Classification of the share-change event. Possible values include: forward_split (share count increases), reverse_split (share count decreases), stock_dividend (shares issued as a dividend)',
            }),
          execution_date: z.iso
            .date()
            .meta({
              description:
                'Date when the stock split takes effect. The adjustment is applied overnight. On the prior trading day, the post-market session is the last session that shows pre-split prices. On the execution date, all trading is already adjusted for the split. This includes the pre-market session.',
            })
            .exactOptional(),
          historical_adjustment_factor: z
            .number()
            .meta({
              description:
                'Cumulative adjustment factor used to offset split effects on historical prices. To adjust a historical price for splits: for a price on date D, find the first split whose `execution_date` is after date D and multiply the unadjusted price by the `historical_adjustment_factor`.',
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Unique identifier for each stock split event' })
            .exactOptional(),
          split_from: z
            .number()
            .meta({ description: 'Denominator of the split ratio (old shares)' })
            .exactOptional(),
          split_to: z
            .number()
            .meta({ description: 'Numerator of the split ratio (new shares)' })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Stock symbol for the company that executed the split' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getStocksVXFloatHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    free_float_percent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_float_percent.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_float_percent.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_float_percent.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'free_float_percent.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('ticker.asc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          effective_date: z.iso
            .date()
            .meta({ description: 'The effective date of the free float measurement.' })
            .exactOptional(),
          free_float: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                "Number of shares freely tradable in the market. Free float shares represent the portion of a company's outstanding shares that is freely tradable in the market, excluding any holdings considered strategic, controlling, or long term. This excludes insiders, directors, founders, 5 percent plus shareholders, cross holdings, government stakes except pensions, restricted or locked up shares, employee plans, and any entities with board influence, leaving only shares that are genuinely available for public trading.",
            })
            .exactOptional(),
          free_float_percent: z
            .number()
            .meta({
              description:
                'Percentage of total shares outstanding that are available for public trading, rounded to two decimal places.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The primary ticker symbol for the stock.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getTmxV1CorporateEventsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date.any_of': z.string().exactOptional(),
    'date.gt': z.string().exactOptional(),
    'date.gte': z.string().exactOptional(),
    'date.lt': z.string().exactOptional(),
    'date.lte': z.string().exactOptional(),
    type: z.string().exactOptional(),
    'type.any_of': z.string().exactOptional(),
    'type.gt': z.string().exactOptional(),
    'type.gte': z.string().exactOptional(),
    'type.lt': z.string().exactOptional(),
    'type.lte': z.string().exactOptional(),
    status: z.string().exactOptional(),
    'status.any_of': z.string().exactOptional(),
    'status.gt': z.string().exactOptional(),
    'status.gte': z.string().exactOptional(),
    'status.lt': z.string().exactOptional(),
    'status.lte': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    isin: z.string().exactOptional(),
    'isin.any_of': z.string().exactOptional(),
    'isin.gt': z.string().exactOptional(),
    'isin.gte': z.string().exactOptional(),
    'isin.lt': z.string().exactOptional(),
    'isin.lte': z.string().exactOptional(),
    trading_venue: z.string().exactOptional(),
    'trading_venue.any_of': z.string().exactOptional(),
    'trading_venue.gt': z.string().exactOptional(),
    'trading_venue.gte': z.string().exactOptional(),
    'trading_venue.lt': z.string().exactOptional(),
    'trading_venue.lte': z.string().exactOptional(),
    tmx_company_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'tmx_company_id.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'tmx_company_id.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'tmx_company_id.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'tmx_company_id.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    tmx_record_id: z.string().exactOptional(),
    'tmx_record_id.any_of': z.string().exactOptional(),
    'tmx_record_id.gt': z.string().exactOptional(),
    'tmx_record_id.gte': z.string().exactOptional(),
    'tmx_record_id.lt': z.string().exactOptional(),
    'tmx_record_id.lte': z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          company_name: z
            .string()
            .meta({ description: 'Full name of the company.' })
            .exactOptional(),
          date: z
            .string()
            .meta({
              description: 'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
            })
            .exactOptional(),
          isin: z
            .string()
            .meta({
              description: "Standard international identifier for the company's common stock.",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Name or title of the event.' }).exactOptional(),
          status: z
            .string()
            .meta({
              description:
                'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
            })
            .exactOptional(),
          ticker: z.string().meta({ description: "The company's stock symbol." }).exactOptional(),
          tmx_company_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Unique numeric identifier for the company used by TMX.' })
            .exactOptional(),
          tmx_record_id: z
            .string()
            .meta({
              description: 'The unique alphanumeric identifier for the event record used by TMX.',
            })
            .exactOptional(),
          trading_venue: z
            .string()
            .meta({
              description:
                "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'URL linking to the primary public source of the event announcement, if available.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getV1ConversionFromToHandler = defineHandler({
  param: z.object({ from: z.string(), to: z.string() }),
  query: z.object({
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      )
      .default(2)
      .exactOptional(),
  }),
  response: z.object({
    converted: z.number().meta({ description: 'The result of the conversion.' }),
    from: z.string().meta({ description: 'The "from" currency symbol.' }),
    initialAmount: z.number().meta({ description: 'The amount to convert.' }),
    last: z
      .object({
        ask: z.number().meta({ description: 'The ask price.' }),
        bid: z.number().meta({ description: 'The bid price.' }),
        exchange: z
          .int()
          .meta({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        timestamp: z.int().meta({ description: 'The Unix millisecond timestamp.' }),
      })
      .meta({
        description: 'Contains the requested quote data for the specified forex currency pair.',
      })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
    symbol: z
      .string()
      .meta({ description: 'The symbol pair that was evaluated from the request.' }),
    to: z.string().meta({ description: 'The "to" currency symbol.' }),
  }),
})

export const getV1HistoricCryptoFromToDateHandler = defineHandler({
  param: z.object({ from: z.string(), to: z.string(), date: z.iso.date() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.string().meta({ description: "The status of this request's response." }),
    z.object({
      day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
      map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
      msLatency: z
        .int()
        .meta({ description: 'The milliseconds of latency for the query results.' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol pair that was evaluated from the request.' }),
      ticks: z.array(
        z.object({
          c: z
            .array(z.int().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            }),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
          s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
          t: z
            .int()
            .meta({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            }),
        }),
      ),
    }),
  ),
})

export const getV1HistoricForexFromToDateHandler = defineHandler({
  param: z.object({ from: z.string(), to: z.string(), date: z.iso.date() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
      map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
      msLatency: z
        .int()
        .meta({ description: 'The milliseconds of latency for the query results.' }),
      pair: z
        .string()
        .meta({ description: 'The currency pair that was evaluated from the request.' }),
      ticks: z.array(
        z.object({
          a: z.number().meta({ description: 'The ask price.' }),
          b: z.number().meta({ description: 'The bid price.' }),
          t: z
            .int()
            .meta({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
        }),
      ),
    }),
  ),
})

export const getV1IndicatorsEmaCryptoTickerHandler = defineHandler({
  param: z.object({ cryptoTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the EMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsEmaFxTickerHandler = defineHandler({
  param: z.object({ fxTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the EMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsEmaIndicesTickerHandler = defineHandler({
  param: z.object({ indicesTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the EMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsEmaOptionsTickerHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the EMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsEmaStockTickerHandler = defineHandler({
  param: z.object({ stockTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the EMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsMacdCryptoTickerHandler = defineHandler({
  param: z.object({ cryptoTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    short_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(12)
      .exactOptional(),
    long_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(26)
      .exactOptional(),
    signal_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              histogram: z
                .float32()
                .meta({
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                })
                .exactOptional(),
              signal: z
                .float32()
                .meta({
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                })
                .exactOptional(),
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          })
          .exactOptional(),
      })
      .meta({ description: 'The results of the MACD indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsMacdFxTickerHandler = defineHandler({
  param: z.object({ fxTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    short_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(12)
      .exactOptional(),
    long_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(26)
      .exactOptional(),
    signal_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              histogram: z
                .float32()
                .meta({
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                })
                .exactOptional(),
              signal: z
                .float32()
                .meta({
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                })
                .exactOptional(),
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          })
          .exactOptional(),
      })
      .meta({ description: 'The results of the MACD indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsMacdIndicesTickerHandler = defineHandler({
  param: z.object({ indicesTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    short_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(12)
      .exactOptional(),
    long_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(26)
      .exactOptional(),
    signal_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              histogram: z
                .float32()
                .meta({
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                })
                .exactOptional(),
              signal: z
                .float32()
                .meta({
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                })
                .exactOptional(),
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          })
          .exactOptional(),
      })
      .meta({ description: 'The results of the MACD indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsMacdOptionsTickerHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    short_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(12)
      .exactOptional(),
    long_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(26)
      .exactOptional(),
    signal_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              histogram: z
                .float32()
                .meta({
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                })
                .exactOptional(),
              signal: z
                .float32()
                .meta({
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                })
                .exactOptional(),
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          })
          .exactOptional(),
      })
      .meta({ description: 'The results of the MACD indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsMacdStockTickerHandler = defineHandler({
  param: z.object({ stockTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    short_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(12)
      .exactOptional(),
    long_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(26)
      .exactOptional(),
    signal_window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(9)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              histogram: z
                .float32()
                .meta({
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                })
                .exactOptional(),
              signal: z
                .float32()
                .meta({
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                })
                .exactOptional(),
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
          })
          .exactOptional(),
      })
      .meta({ description: 'The results of the MACD indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsRsiCryptoTickerHandler = defineHandler({
  param: z.object({ cryptoTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(14)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the RSI indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsRsiFxTickerHandler = defineHandler({
  param: z.object({ fxTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(14)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the RSI indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsRsiIndicesTickerHandler = defineHandler({
  param: z.object({ indicesTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(14)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the RSI indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsRsiOptionsTickerHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(14)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the RSI indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsRsiStockTickerHandler = defineHandler({
  param: z.object({ stockTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(14)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the RSI indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsSmaCryptoTickerHandler = defineHandler({
  param: z.object({ cryptoTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the SMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsSmaFxTickerHandler = defineHandler({
  param: z.object({ fxTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the SMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsSmaIndicesTickerHandler = defineHandler({
  param: z.object({ indicesTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the SMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsSmaOptionsTickerHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the SMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1IndicatorsSmaStockTickerHandler = defineHandler({
  param: z.object({ stockTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    timespan: z
      .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
      .default('day')
      .exactOptional(),
    adjusted: z.stringbool().default(true).exactOptional(),
    window: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
    expand_underlying: z.stringbool().default(false).exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(5000),
      )
      .default(10)
      .exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        underlying: z
          .object({
            aggregates: z
              .array(
                z.object({
                  c: z
                    .float32()
                    .meta({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                  h: z
                    .float32()
                    .meta({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                  l: z
                    .float32()
                    .meta({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                  n: z
                    .int()
                    .meta({ description: 'The number of transactions in the aggregate window.' }),
                  o: z
                    .float32()
                    .meta({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                  otc: z
                    .boolean()
                    .meta({
                      description:
                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                    })
                    .exactOptional(),
                  t: z
                    .float32()
                    .meta({
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                  v: z
                    .float32()
                    .meta({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  vw: z.float32().meta({ description: 'The volume weighted average price.' }),
                }),
              )
              .meta({
                description: 'The array of aggregates used in the calculation of this indicator.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL which can be used to request the underlying aggregates used in this request.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The underlying aggregates used.' })
          .exactOptional(),
        values: z
          .array(
            z.object({
              timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                })
                .exactOptional(),
              value: z
                .float32()
                .meta({
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Timestamp or indicator value.' })
          .exactOptional(),
      })
      .meta({ description: 'The results of the SMA indicator calculation.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV1LastCryptoFromToHandler = defineHandler({
  param: z.object({ from: z.string(), to: z.string() }),
  response: z.object({
    last: z
      .object({
        conditions: z
          .array(z.int32().meta({ description: 'The condition code.' }))
          .meta({
            description:
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          })
          .exactOptional(),
        exchange: z
          .int()
          .meta({
            description:
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
          }),
        price: z
          .number()
          .meta({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          }),
        size: z.number().meta({ description: 'The size of a trade (also known as volume).' }),
        timestamp: z.int().meta({ description: 'The Unix millisecond timestamp.' }),
      })
      .meta({
        description: 'Contains the requested trade data for the specified cryptocurrency pair.',
      })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
    symbol: z
      .string()
      .meta({ description: 'The symbol pair that was evaluated from the request.' }),
  }),
})

export const getV1LastQuoteCurrenciesFromToHandler = defineHandler({
  param: z.object({ from: z.string(), to: z.string() }),
  response: z.object({
    last: z
      .object({
        ask: z.number().meta({ description: 'The ask price.' }),
        bid: z.number().meta({ description: 'The bid price.' }),
        exchange: z
          .int()
          .meta({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        timestamp: z.int().meta({ description: 'The Unix millisecond timestamp.' }),
      })
      .meta({
        description: 'Contains the requested quote data for the specified forex currency pair.',
      })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
    symbol: z
      .string()
      .meta({ description: 'The symbol pair that was evaluated from the request.' }),
  }),
})

export const getV1MarketstatusNowHandler = defineHandler({
  response: z.object({
    afterHours: z
      .boolean()
      .meta({ description: 'Whether or not the market is in post-market hours.' })
      .exactOptional(),
    currencies: z
      .object({
        crypto: z
          .string()
          .meta({ description: 'The status of the crypto market.' })
          .exactOptional(),
        fx: z.string().meta({ description: 'The status of the forex market.' }).exactOptional(),
      })
      .meta({ description: 'Contains the status of various currency markets.' })
      .exactOptional(),
    earlyHours: z
      .boolean()
      .meta({ description: 'Whether or not the market is in pre-market hours.' })
      .exactOptional(),
    exchanges: z
      .object({
        nasdaq: z
          .string()
          .meta({ description: 'The status of the Nasdaq market.' })
          .exactOptional(),
        nyse: z.string().meta({ description: 'The status of the NYSE market.' }).exactOptional(),
        otc: z.string().meta({ description: 'The status of the OTC market.' }).exactOptional(),
      })
      .meta({
        description: 'Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).',
      })
      .exactOptional(),
    indicesGroups: z
      .object({
        cccy: z
          .string()
          .meta({
            description:
              'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
          })
          .exactOptional(),
        cgi: z
          .string()
          .meta({ description: 'The status of Cboe Global Indices ("CGI") trading hours.' })
          .exactOptional(),
        dow_jones: z
          .string()
          .meta({ description: 'The status of Dow Jones indices trading hours' })
          .exactOptional(),
        ftse_russell: z
          .string()
          .meta({
            description:
              'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
          })
          .exactOptional(),
        msci: z
          .string()
          .meta({
            description:
              'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
          })
          .exactOptional(),
        mstar: z
          .string()
          .meta({ description: 'The status of Morningstar ("MSTAR") indices trading hours.' })
          .exactOptional(),
        mstarc: z
          .string()
          .meta({
            description: 'The status of Morningstar Customer ("MSTARC") indices trading hours.',
          })
          .exactOptional(),
        nasdaq: z
          .string()
          .meta({
            description:
              'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
          })
          .exactOptional(),
        s_and_p: z
          .string()
          .meta({ description: 'The status of Standard & Poor\'s ("S&P") indices trading hours.' })
          .exactOptional(),
        societe_generale: z
          .string()
          .meta({ description: 'The status of Societe Generale indices trading hours.' })
          .exactOptional(),
      })
      .meta({
        description: 'Contains the status of various index groups (e.g., MSCI, FTSE Russell).',
      })
      .exactOptional(),
    market: z
      .string()
      .meta({ description: 'The status of the market as a whole.' })
      .exactOptional(),
    overnight: z
      .boolean()
      .meta({
        description: 'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
      })
      .exactOptional(),
    serverTime: z
      .string()
      .meta({
        description: 'The current time of the server, returned as a date-time in RFC3339 format.',
      })
      .exactOptional(),
  }),
})

export const getV1MarketstatusUpcomingHandler = defineHandler({
  response: z.array(
    z.object({
      close: z
        .string()
        .meta({ description: "The market close time on the holiday (if it's not closed)." })
        .exactOptional(),
      date: z.string().meta({ description: 'The date of the holiday.' }).exactOptional(),
      exchange: z.string().meta({ description: 'Which market the record is for.' }).exactOptional(),
      name: z.string().meta({ description: 'The name of the holiday.' }).exactOptional(),
      open: z
        .string()
        .meta({ description: "The market open time on the holiday (if it's not closed)." })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'The status of the market on the holiday.' })
        .exactOptional(),
    }),
  ),
})

export const getV1OpenCloseCryptoFromToDateHandler = defineHandler({
  param: z.object({ from: z.string(), to: z.string(), date: z.iso.date() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.object({
    close: z
      .number()
      .meta({ description: 'The close price for the symbol in the given time period.' }),
    closingTrades: z
      .array(
        z.object({
          c: z
            .array(z.int().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            }),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
          s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
          t: z
            .int()
            .meta({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' }),
    day: z.iso.date().meta({ description: 'The date requested.' }),
    isUTC: z.boolean().meta({ description: 'Whether or not the timestamps are in UTC timezone.' }),
    open: z
      .number()
      .meta({ description: 'The open price for the symbol in the given time period.' }),
    openTrades: z
      .array(
        z.object({
          c: z
            .array(z.int().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            }),
          i: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
          p: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
          s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
          t: z
            .int()
            .meta({
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
          x: z
            .int()
            .meta({
              description:
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' }),
    symbol: z
      .string()
      .meta({ description: 'The symbol pair that was evaluated from the request.' }),
  }),
})

export const getV1OpenCloseIndicesTickerDateHandler = defineHandler({
  param: z.object({ indicesTicker: z.string(), date: z.string() }),
  response: z.object({
    afterHours: z
      .number()
      .meta({ description: 'The close value of the ticker symbol in after hours trading.' })
      .exactOptional(),
    close: z
      .number()
      .meta({ description: 'The close value for the symbol in the given time period.' }),
    from: z.iso.date().meta({ description: 'The requested date.' }),
    high: z
      .number()
      .meta({ description: 'The highest value for the symbol in the given time period.' }),
    low: z
      .number()
      .meta({ description: 'The lowest value for the symbol in the given time period.' }),
    open: z
      .number()
      .meta({ description: 'The open value for the symbol in the given time period.' }),
    preMarket: z
      .number()
      .meta({ description: 'The open value of the ticker symbol in pre-market trading.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
    symbol: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
  }),
})

export const getV1OpenCloseOptionsTickerDateHandler = defineHandler({
  param: z.object({ optionsTicker: z.string(), date: z.iso.date() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.object({
    afterHours: z
      .number()
      .meta({ description: 'The close price of the ticker symbol in after hours trading.' })
      .exactOptional(),
    close: z
      .number()
      .meta({ description: 'The close price for the symbol in the given time period.' }),
    from: z.iso.date().meta({ description: 'The requested date.' }),
    high: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    low: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    open: z
      .number()
      .meta({ description: 'The open price for the symbol in the given time period.' }),
    otc: z
      .boolean()
      .meta({
        description:
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      })
      .exactOptional(),
    preMarket: z
      .number()
      .meta({ description: 'The open price of the ticker symbol in pre-market trading.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
    symbol: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
    volume: z
      .number()
      .meta({ description: 'The trading volume of the symbol in the given time period.' }),
  }),
})

export const getV1OpenCloseStocksTickerDateHandler = defineHandler({
  param: z.object({ stocksTicker: z.string(), date: z.iso.date() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.object({
    afterHours: z
      .number()
      .meta({ description: 'The close price of the ticker symbol in after hours trading.' })
      .exactOptional(),
    close: z
      .number()
      .meta({ description: 'The close price for the symbol in the given time period.' }),
    from: z.iso.date().meta({ description: 'The requested date.' }),
    high: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    low: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    open: z
      .number()
      .meta({ description: 'The open price for the symbol in the given time period.' }),
    otc: z
      .boolean()
      .meta({
        description:
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      })
      .exactOptional(),
    preMarket: z
      .number()
      .meta({ description: 'The open price of the ticker symbol in pre-market trading.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
    symbol: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
    volume: z
      .number()
      .meta({ description: 'The trading volume of the symbol in the given time period.' }),
  }),
})

export const getV1ReferenceIposHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    us_code: z.string().exactOptional(),
    'us_code.any_of': z.string().exactOptional(),
    'us_code.gt': z.string().exactOptional(),
    'us_code.gte': z.string().exactOptional(),
    'us_code.lt': z.string().exactOptional(),
    'us_code.lte': z.string().exactOptional(),
    isin: z.string().exactOptional(),
    'isin.any_of': z.string().exactOptional(),
    'isin.gt': z.string().exactOptional(),
    'isin.gte': z.string().exactOptional(),
    'isin.lt': z.string().exactOptional(),
    'isin.lte': z.string().exactOptional(),
    listing_date: z.string().exactOptional(),
    'listing_date.gt': z.string().exactOptional(),
    'listing_date.gte': z.string().exactOptional(),
    'listing_date.lt': z.string().exactOptional(),
    'listing_date.lte': z.string().exactOptional(),
    ipo_status: z
      .enum([
        'direct_listing_process',
        'history',
        'new',
        'pending',
        'postponed',
        'rumor',
        'withdrawn',
      ])
      .exactOptional(),
    'ipo_status.any_of': z
      .enum([
        'direct_listing_process',
        'history',
        'new',
        'pending',
        'postponed',
        'rumor',
        'withdrawn',
      ])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
    sort: z.string().default('listing_date.desc').exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          announced_date: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The date when the IPO event was announced.' })
            .exactOptional(),
          currency_code: z
            .string()
            .meta({ description: 'Underlying currency of the security.' })
            .exactOptional(),
          final_issue_price: z
            .number()
            .meta({
              description:
                'The price set by the company and its underwriters before the IPO goes live.',
            })
            .exactOptional(),
          highest_offer_price: z
            .number()
            .meta({
              description:
                'The highest price within the IPO price range that the company might use to price the shares.',
            })
            .exactOptional(),
          ipo_status: z.string().meta({ description: 'The status of the IPO.' }).exactOptional(),
          isin: z
            .string()
            .meta({
              description:
                'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
            })
            .exactOptional(),
          issuer_name: z.string().meta({ description: 'Name of issuer.' }).exactOptional(),
          last_updated: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The date when the IPO event was last modified.' })
            .exactOptional(),
          listing_date: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'First trading date for the newly listed entity.' })
            .exactOptional(),
          lot_size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The minimum number of shares that an investor may apply for during an IPO.',
            })
            .exactOptional(),
          lowest_offer_price: z
            .number()
            .meta({
              description:
                'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
            })
            .exactOptional(),
          max_shares_offered: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The upper limit of the shares that the company is offering to investors.',
            })
            .exactOptional(),
          min_shares_offered: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The lower limit of shares that the company is willing to sell in the IPO.',
            })
            .exactOptional(),
          primary_exchange: z
            .string()
            .meta({
              description:
                'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
            })
            .exactOptional(),
          security_description: z
            .string()
            .meta({ description: 'A brief description of the security. e.g. Class A Shares' })
            .exactOptional(),
          security_type: z
            .string()
            .meta({
              description:
                'The classification of the stock. For example, CS stands for Common Stock.',
            })
            .exactOptional(),
          shares_outstanding: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The total number of shares that the company has issued and are held by investors.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The ticker symbol of the IPO event.' })
            .exactOptional(),
          total_offer_size: z
            .number()
            .meta({ description: 'The total amount raised by the company for IPO.' })
            .exactOptional(),
          us_code: z
            .string()
            .meta({
              description:
                'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The results for this request.' }),
    status: z.literal('OK').meta({ description: "The status of this request's response." }),
  }),
})

export const getV1ReferenceSecFilingsHandler = defineHandler({
  query: z.object({
    type: z.enum(['10-K', '10-Q']).meta({ description: 'Filing Type' }).exactOptional(),
    filing_date: z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The date when the filing was filed in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    period_of_report_date: z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The period of report for the filing in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    has_xbrl: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
    'entities.company_data.name': z
      .string()
      .meta({ examples: ['Facebook Inc'] })
      .exactOptional(),
    'entities.company_data.cik': z
      .string()
      .meta({ description: 'Central Index Key (CIK) Number' })
      .exactOptional(),
    'entities.company_data.ticker': z.string().meta({ description: 'Ticker' }).exactOptional(),
    'entities.company_data.sic': z
      .string()
      .meta({ description: 'Standard Industrial Classification (SIC)' })
      .exactOptional(),
    'filing_date.gte': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The date when the filing was filed in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'filing_date.gt': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The date when the filing was filed in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'filing_date.lte': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The date when the filing was filed in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'filing_date.lt': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The date when the filing was filed in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'period_of_report_date.gte': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The period of report for the filing in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'period_of_report_date.gt': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The period of report for the filing in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'period_of_report_date.lte': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The period of report for the filing in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'period_of_report_date.lt': z
      .string()
      .regex(/^[0-9]{8}$/)
      .meta({
        description: 'The period of report for the filing in YYYYMMDD format.',
        examples: ['20210101'],
      })
      .exactOptional(),
    'entities.company_data.name.search': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum(['filing_date', 'period_of_report_date'])
      .default('filing_date')
      .meta({ examples: ['filing_date'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next_url: z.string().exactOptional(),
    request_id: z.string(),
    results: z.array(
      z
        .looseObject({
          acceptance_datetime: z
            .string()
            .meta({
              description:
                'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
            })
            .exactOptional(),
          accession_number: z.string().meta({ description: 'Filing Accession Number' }),
          entities: z
            .array(
              z
                .object({
                  company_data: z
                    .object({
                      cik: z.string().meta({ description: 'Central Index Key (CIK) Number' }),
                      name: z.string().meta({ examples: ['Facebook Inc'] }),
                      sic: z
                        .string()
                        .meta({ description: 'Standard Industrial Classification (SIC)' }),
                      ticker: z.string().meta({ description: 'Ticker' }).exactOptional(),
                    })
                    .exactOptional(),
                  relation: z
                    .literal('filer')
                    .meta({ description: 'Relationship of this entity to the filing.' }),
                })
                .meta({ description: 'A filing entity (e.g. the document filer).' }),
            )
            .meta({ description: 'Entities related to the filing (e.g. the document filers).' }),
          files_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of files associated with the filing.' }),
          filing_date: z
            .string()
            .regex(/^[0-9]{8}$/)
            .meta({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              examples: ['20210101'],
            }),
          id: z.string().meta({ description: 'Unique identifier for the filing.' }),
          period_of_report_date: z
            .string()
            .regex(/^[0-9]{8}$/)
            .meta({
              description: 'The period of report for the filing in YYYYMMDD format.',
              examples: ['20210101'],
            }),
          source_url: z
            .url()
            .meta({
              description:
                'The source URL is a link back to the upstream source for this filing\ndocument.',
              examples: [
                'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
              ],
            }),
          type: z.enum(['10-K', '10-Q']).meta({ description: 'Filing Type' }),
        })
        .refine((val) => ['download_url'].every((key) => key in val)),
    ),
    status: z.string(),
  }),
})

export const getV1ReferenceSecFilingsFilingIdHandler = defineHandler({
  param: z.object({
    filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
  }),
  response: z.object({
    results: z
      .looseObject({
        acceptance_datetime: z
          .string()
          .meta({
            description:
              'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
          })
          .exactOptional(),
        accession_number: z.string().meta({ description: 'Filing Accession Number' }),
        entities: z
          .array(
            z
              .object({
                company_data: z
                  .object({
                    cik: z.string().meta({ description: 'Central Index Key (CIK) Number' }),
                    name: z.string().meta({ examples: ['Facebook Inc'] }),
                    sic: z
                      .string()
                      .meta({ description: 'Standard Industrial Classification (SIC)' }),
                    ticker: z.string().meta({ description: 'Ticker' }).exactOptional(),
                  })
                  .exactOptional(),
                relation: z
                  .literal('filer')
                  .meta({ description: 'Relationship of this entity to the filing.' }),
              })
              .meta({ description: 'A filing entity (e.g. the document filer).' }),
          )
          .meta({ description: 'Entities related to the filing (e.g. the document filers).' }),
        files_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of files associated with the filing.' }),
        filing_date: z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          }),
        id: z.string().meta({ description: 'Unique identifier for the filing.' }),
        period_of_report_date: z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          }),
        source_url: z
          .url()
          .meta({
            description:
              'The source URL is a link back to the upstream source for this filing\ndocument.',
            examples: [
              'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
            ],
          }),
        type: z.enum(['10-K', '10-Q']).meta({ description: 'Filing Type' }),
      })
      .refine((val) => ['download_url'].every((key) => key in val))
      .exactOptional(),
  }),
})

export const getV1ReferenceSecFilingsFilingIdFilesHandler = defineHandler({
  param: z.object({
    filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
  }),
  query: z.object({
    sequence: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'File Sequence Number' })
      .exactOptional(),
    filename: z.string().meta({ description: 'The name for the file.' }).exactOptional(),
    'sequence.gte': z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'File Sequence Number' })
      .exactOptional(),
    'sequence.gt': z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'File Sequence Number' })
      .exactOptional(),
    'sequence.lte': z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'File Sequence Number' })
      .exactOptional(),
    'sequence.lt': z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'File Sequence Number' })
      .exactOptional(),
    'filename.gte': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
    'filename.gt': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
    'filename.lte': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
    'filename.lt': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum(['sequence', 'filename'])
      .default('sequence')
      .meta({ examples: ['sequence'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next_url: z.string().exactOptional(),
    request_id: z.string(),
    results: z.array(
      z
        .looseObject({
          description: z
            .string()
            .meta({ description: 'A description for the contents of the file.' }),
          filename: z.string().meta({ description: 'The name for the file.' }).exactOptional(),
          id: z
            .string()
            .meta({
              description: 'An identifier unique to the filing for this data entry.',
              examples: ['1'],
            }),
          sequence: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'File Sequence Number' }),
          size_bytes: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The size of the file in bytes.' }),
          source_url: z
            .url()
            .meta({
              description: 'The source URL is a link back to the upstream source for this file.',
            }),
          type: z.string().meta({ description: 'The type of document contained in the file.' }),
        })
        .refine((val) => ['file'].every((key) => key in val))
        .meta({
          description:
            'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
        }),
    ),
    status: z.string(),
  }),
})

export const getV1ReferenceSecFilingsFilingIdFilesFileIdHandler = defineHandler({
  param: z.object({
    filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
    file_id: z
      .string()
      .meta({
        description: 'An identifier unique to the filing for this data entry.',
        examples: ['1'],
      }),
  }),
  response: z
    .looseObject({
      description: z.string().meta({ description: 'A description for the contents of the file.' }),
      filename: z.string().meta({ description: 'The name for the file.' }).exactOptional(),
      id: z
        .string()
        .meta({
          description: 'An identifier unique to the filing for this data entry.',
          examples: ['1'],
        }),
      sequence: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'File Sequence Number' }),
      size_bytes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The size of the file in bytes.' }),
      source_url: z
        .url()
        .meta({
          description: 'The source URL is a link back to the upstream source for this file.',
        }),
      type: z.string().meta({ description: 'The type of document contained in the file.' }),
    })
    .refine((val) => ['file'].every((key) => key in val))
    .meta({
      description:
        'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
    }),
})

export const getV1RelatedCompaniesTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  response: z.object({
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z
          .object({
            ticker: z.string().meta({ description: 'A ticker related to the requested ticker.' }),
          })
          .meta({ description: 'The tickers related to the requested ticker.' }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
    ticker: z.string().meta({ description: 'The ticker being queried.' }).exactOptional(),
  }),
})

export const getV2AggsGroupedLocaleGlobalMarketCryptoDateHandler = defineHandler({
  param: z.object({ date: z.string() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.object({
      adjusted: z
        .boolean()
        .meta({ description: 'Whether or not this response was adjusted for splits.' }),
      queryCount: z
        .int()
        .meta({
          description: 'The number of aggregates (minute or day) used to generate the response.',
        }),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      resultsCount: z.int().meta({ description: 'The total number of results for this request.' }),
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description: 'The Unix millisecond timestamp for the end of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsGroupedLocaleGlobalMarketFxDateHandler = defineHandler({
  param: z.object({ date: z.string() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.object({
      adjusted: z
        .boolean()
        .meta({ description: 'Whether or not this response was adjusted for splits.' }),
      queryCount: z
        .int()
        .meta({
          description: 'The number of aggregates (minute or day) used to generate the response.',
        }),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      resultsCount: z.int().meta({ description: 'The total number of results for this request.' }),
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description: 'The Unix millisecond timestamp for the end of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsGroupedLocaleUsMarketStocksDateHandler = defineHandler({
  param: z.object({ date: z.string() }),
  query: z.object({
    adjusted: z.stringbool().exactOptional(),
    include_otc: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    z.object({
      adjusted: z
        .boolean()
        .meta({ description: 'Whether or not this response was adjusted for splits.' }),
      queryCount: z
        .int()
        .meta({
          description: 'The number of aggregates (minute or day) used to generate the response.',
        }),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      resultsCount: z.int().meta({ description: 'The total number of results for this request.' }),
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            otc: z
              .boolean()
              .meta({
                description:
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              })
              .exactOptional(),
            t: z
              .int()
              .meta({
                description: 'The Unix millisecond timestamp for the end of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerCryptoTickerPrevHandler = defineHandler({
  param: z.object({ cryptoTicker: z.string() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description: 'The Unix millisecond timestamp for the end of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: z.object({
    cryptoTicker: z.string(),
    multiplier: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
    from: z.string(),
    to: z.string(),
  }),
  query: z.object({
    adjusted: z.stringbool().exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerForexTickerPrevHandler = defineHandler({
  param: z.object({ forexTicker: z.string() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerForexTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: z.object({
    forexTicker: z.string(),
    multiplier: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
    from: z.string(),
    to: z.string(),
  }),
  query: z.object({
    adjusted: z.stringbool().exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerIndicesTickerPrevHandler = defineHandler({
  param: z.object({ indicesTicker: z.string() }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close value for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest value for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest value for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open value for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: z.object({
    indicesTicker: z.string(),
    multiplier: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
    from: z.string(),
    to: z.string(),
  }),
  query: z.object({
    sort: z.enum(['asc', 'desc']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            c: z
              .number()
              .meta({ description: 'The close value for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest value for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest value for the symbol in the given time period.' }),
            o: z
              .number()
              .meta({ description: 'The open value for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerOptionsTickerPrevHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: z.object({
    optionsTicker: z.string(),
    multiplier: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
    from: z.string(),
    to: z.string(),
  }),
  query: z.object({
    adjusted: z.stringbool().exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerStocksTickerPrevHandler = defineHandler({
  param: z.object({ stocksTicker: z.string() }),
  query: z.object({ adjusted: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.intersection(
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
      }),
      z.object({
        adjusted: z
          .boolean()
          .meta({ description: 'Whether or not this response was adjusted for splits.' }),
        queryCount: z
          .int()
          .meta({
            description: 'The number of aggregates (minute or day) used to generate the response.',
          }),
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
        resultsCount: z
          .int()
          .meta({ description: 'The total number of results for this request.' }),
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
    ),
    z.object({
      results: z
        .array(
          z.object({
            T: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            c: z
              .number()
              .meta({ description: 'The close price for the symbol in the given time period.' }),
            h: z
              .number()
              .meta({ description: 'The highest price for the symbol in the given time period.' }),
            l: z
              .number()
              .meta({ description: 'The lowest price for the symbol in the given time period.' }),
            n: z
              .int()
              .meta({ description: 'The number of transactions in the aggregate window.' })
              .exactOptional(),
            o: z
              .number()
              .meta({ description: 'The open price for the symbol in the given time period.' }),
            t: z
              .int()
              .meta({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
            v: z
              .number()
              .meta({ description: 'The trading volume of the symbol in the given time period.' }),
            vw: z
              .number()
              .meta({ description: 'The volume weighted average price.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToHandler = defineHandler({
  param: z.object({
    stocksTicker: z.string(),
    multiplier: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
    from: z.string(),
    to: z.string(),
  }),
  query: z.object({
    adjusted: z.stringbool().exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
        }),
        z.object({
          adjusted: z
            .boolean()
            .meta({ description: 'Whether or not this response was adjusted for splits.' }),
          queryCount: z
            .int()
            .meta({
              description:
                'The number of aggregates (minute or day) used to generate the response.',
            }),
          request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
          resultsCount: z
            .int()
            .meta({ description: 'The total number of results for this request.' }),
          status: z.string().meta({ description: "The status of this request's response." }),
        }),
      ),
      z.object({
        results: z
          .array(
            z.object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              otc: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                })
                .exactOptional(),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z
                .number()
                .meta({ description: 'The volume weighted average price.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of results containing the requested data.' })
          .exactOptional(),
      }),
    ),
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
        .exactOptional(),
    }),
  ),
})

export const getV2LastNbboStocksTickerHandler = defineHandler({
  param: z.object({ stocksTicker: z.string() }),
  response: z.object({
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        P: z.number().meta({ description: 'The ask price.' }).exactOptional(),
        S: z
          .int()
          .meta({
            description:
              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
          })
          .exactOptional(),
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        X: z
          .int()
          .meta({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          })
          .exactOptional(),
        c: z
          .array(z.int32().meta({ description: 'The condition code.' }))
          .meta({
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          })
          .exactOptional(),
        f: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          })
          .exactOptional(),
        i: z
          .array(z.int32().meta({ description: 'The indicator code.' }))
          .meta({
            description:
              'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
          })
          .exactOptional(),
        p: z.number().meta({ description: 'The bid price.' }).exactOptional(),
        q: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          }),
        s: z
          .int()
          .meta({
            description:
              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
          })
          .exactOptional(),
        t: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
        x: z
          .int()
          .meta({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          })
          .exactOptional(),
        y: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
        z: z
          .int()
          .meta({
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          })
          .exactOptional(),
      })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV2LastTradeOptionsTickerHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  response: z.object({
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .array(z.int32().meta({ description: 'The condition code.' }))
          .meta({
            description:
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
          })
          .exactOptional(),
        e: z.int().meta({ description: 'The trade correction indicator.' }).exactOptional(),
        f: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          })
          .exactOptional(),
        i: z
          .string()
          .meta({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          }),
        p: z
          .number()
          .meta({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          }),
        q: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          }),
        r: z
          .int()
          .meta({
            description: 'The ID for the Trade Reporting Facility where the trade took place.',
          })
          .exactOptional(),
        s: z
          .number()
          .meta({ description: 'The size of a trade (also known as volume).' })
          .exactOptional(),
        t: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
        x: z
          .int()
          .meta({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        y: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
        z: z
          .int()
          .meta({
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          })
          .exactOptional(),
      })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV2LastTradeStocksTickerHandler = defineHandler({
  param: z.object({ stocksTicker: z.string() }),
  response: z.object({
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        T: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
        c: z
          .array(z.int32().meta({ description: 'The condition code.' }))
          .meta({
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          })
          .exactOptional(),
        ds: z
          .string()
          .meta({
            description:
              'The size of the trade including the fractional component. This is represented as a decimal string.',
          }),
        e: z.int().meta({ description: 'The trade correction indicator.' }).exactOptional(),
        f: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          })
          .exactOptional(),
        i: z
          .string()
          .meta({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          }),
        p: z
          .number()
          .meta({
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          }),
        q: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          }),
        r: z
          .int()
          .meta({
            description: 'The ID for the Trade Reporting Facility where the trade took place.',
          })
          .exactOptional(),
        s: z
          .number()
          .meta({ description: 'The size of a trade (also known as volume).' })
          .exactOptional(),
        t: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          }),
        x: z
          .int()
          .meta({
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        y: z
          .int()
          .meta({
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
        z: z
          .int()
          .meta({
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          })
          .exactOptional(),
      })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV2ReferenceNewsHandler = defineHandler({
  query: z.object({
    ticker: z
      .string()
      .meta({ description: 'The exchange symbol that this item is traded under.' })
      .exactOptional(),
    published_utc: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    'ticker.gte': z
      .string()
      .meta({ description: 'The exchange symbol that this item is traded under.' })
      .exactOptional(),
    'ticker.gt': z
      .string()
      .meta({ description: 'The exchange symbol that this item is traded under.' })
      .exactOptional(),
    'ticker.lte': z
      .string()
      .meta({ description: 'The exchange symbol that this item is traded under.' })
      .exactOptional(),
    'ticker.lt': z
      .string()
      .meta({ description: 'The exchange symbol that this item is traded under.' })
      .exactOptional(),
    'published_utc.gte': z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    'published_utc.gt': z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    'published_utc.lte': z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    'published_utc.lt': z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('published_utc')
      .default('published_utc')
      .meta({ examples: ['published_utc'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z
      .int()
      .meta({ description: 'The total number of results for this request.' })
      .exactOptional(),
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          amp_url: z
            .string()
            .meta({ description: 'The mobile friendly Accelerated Mobile Page (AMP) URL.' })
            .exactOptional(),
          article_url: z.string().meta({ description: 'A link to the news article.' }),
          author: z.string().meta({ description: "The article's author." }),
          description: z
            .string()
            .meta({ description: 'A description of the article.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Unique identifier for the article.' }),
          image_url: z.string().meta({ description: "The article's image URL." }).exactOptional(),
          insights: z
            .array(
              z.object({
                sentiment: z
                  .enum(['positive', 'neutral', 'negative'])
                  .meta({ description: 'The sentiment of the insight.' }),
                sentiment_reasoning: z
                  .string()
                  .meta({ description: 'The reasoning behind the sentiment.' }),
                ticker: z
                  .string()
                  .meta({ description: 'The ticker symbol associated with the insight.' }),
              }),
            )
            .meta({ description: 'The insights related to the article.' })
            .exactOptional(),
          keywords: z
            .array(z.string())
            .meta({
              description:
                'The keywords associated with the article (which will vary depending on\nthe publishing source).',
            })
            .exactOptional(),
          published_utc: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
            }),
          publisher: z
            .object({
              favicon_url: z
                .string()
                .meta({ description: "The publisher's homepage favicon URL." })
                .exactOptional(),
              homepage_url: z.string().meta({ description: "The publisher's homepage URL." }),
              logo_url: z.string().meta({ description: "The publisher's logo URL." }),
              name: z.string().meta({ description: "The publisher's name." }),
            })
            .meta({
              description:
                "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
            }),
          tickers: z
            .array(
              z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
            )
            .meta({ description: 'The ticker symbols associated with the article.' }),
          title: z.string().meta({ description: 'The title of the news article.' }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersHandler = defineHandler({
  query: z.object({
    tickers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      tickers: z
        .array(
          z.object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent daily bar for this ticker.' }),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastTrade: z
              .object({
                c: z
                  .array(z.int().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                  }),
                i: z
                  .string()
                  .meta({
                    description:
                      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                  }),
                p: z
                  .number()
                  .meta({
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                  }),
                s: z.number().meta({ description: 'The size (volume) of the trade.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                  }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                  }),
              })
              .meta({ description: 'The most recent trade for this ticker.' }),
            min: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' }),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: "The previous day's bar for this ticker." }),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' }),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' }),
            updated: z.int().meta({ description: 'The last updated timestamp.' }),
          }),
        )
        .meta({ description: 'An array of snapshot data for the specified tickers.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  response: z.intersection(
    z.intersection(
      z.object({
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      }),
    ),
    z.object({
      ticker: z
        .object({
          day: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z.number().meta({ description: 'The volume weighted average price.' }),
            })
            .meta({ description: 'The most recent daily bar for this ticker.' }),
          fmv: z
            .number()
            .meta({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            })
            .exactOptional(),
          lastTrade: z
            .object({
              c: z
                .array(z.int().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                }),
              i: z
                .string()
                .meta({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
              p: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
              s: z.number().meta({ description: 'The size (volume) of the trade.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                }),
              x: z
                .int()
                .meta({
                  description:
                    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                }),
            })
            .meta({ description: 'The most recent trade for this ticker.' }),
          min: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z.number().meta({ description: 'The volume weighted average price.' }),
            })
            .meta({ description: 'The most recent minute bar for this ticker.' }),
          prevDay: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z.number().meta({ description: 'The volume weighted average price.' }),
            })
            .meta({ description: "The previous day's bar for this ticker." }),
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          todaysChange: z
            .number()
            .meta({ description: 'The value of the change from the previous day.' }),
          todaysChangePerc: z
            .number()
            .meta({ description: 'The percentage change since the previous day.' }),
          updated: z.int().meta({ description: 'The last updated timestamp.' }),
        })
        .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  response: z.intersection(
    z.string().meta({ description: "The status of this request's response." }),
    z.object({
      data: z
        .object({
          askCount: z
            .number()
            .meta({ description: 'The combined total number of asks in the book.' }),
          asks: z.array(
            z.object({
              p: z.number().meta({ description: 'The price of this book level.' }),
              x: z
                .object({})
                .meta({
                  description:
                    'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                }),
            }),
          ),
          bidCount: z
            .number()
            .meta({ description: 'The combined total number of bids in the book.' }),
          bids: z.array(
            z.object({
              p: z.number().meta({ description: 'The price of this book level.' }),
              x: z
                .object({})
                .meta({
                  description:
                    'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                }),
            }),
          ),
          spread: z
            .number()
            .meta({
              description:
                'The difference between the best bid and the best ask price across exchanges.',
            }),
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          updated: z.int().meta({ description: 'The last updated timestamp.' }),
        })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleGlobalMarketsCryptoDirectionHandler = defineHandler({
  param: z.object({ direction: z.enum(['gainers', 'losers']) }),
  response: z.intersection(
    z.string().meta({ description: "The status of this request's response." }),
    z.object({
      tickers: z
        .array(
          z.object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent daily bar for this ticker.' }),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastTrade: z
              .object({
                c: z
                  .array(z.int().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                  }),
                i: z
                  .string()
                  .meta({
                    description:
                      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                  }),
                p: z
                  .number()
                  .meta({
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                  }),
                s: z.number().meta({ description: 'The size (volume) of the trade.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                  }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                  }),
              })
              .meta({ description: 'The most recent trade for this ticker.' }),
            min: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' }),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: "The previous day's bar for this ticker." }),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' }),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' }),
            updated: z.int().meta({ description: 'The last updated timestamp.' }),
          }),
        )
        .meta({ description: 'An array of snapshot data for the specified tickers.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleGlobalMarketsForexTickersHandler = defineHandler({
  query: z.object({
    tickers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      tickers: z
        .array(
          z.object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
              })
              .meta({
                description:
                  'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
              }),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastQuote: z
              .object({
                a: z.number().meta({ description: 'The ask price.' }),
                b: z.number().meta({ description: 'The bid price.' }),
                t: z
                  .int()
                  .meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
                x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
              })
              .meta({ description: 'The most recent quote for this ticker.' }),
            min: z
              .object({
                c: z
                  .number()
                  .meta({ description: 'The close price for the symbol in the given time period.' })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  })
                  .exactOptional(),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  })
                  .exactOptional(),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' })
                  .exactOptional(),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' })
                  .exactOptional(),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' }),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({
                description:
                  "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              }),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' }),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' }),
            updated: z.int().meta({ description: 'The last updated timestamp.' }),
          }),
        )
        .meta({ description: 'An array of snapshot data for the specified tickers.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleGlobalMarketsForexTickersTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  response: z.intersection(
    z.intersection(
      z.object({
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      }),
    ),
    z.object({
      ticker: z
        .object({
          day: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
            })
            .meta({
              description:
                'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            }),
          fmv: z
            .number()
            .meta({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            })
            .exactOptional(),
          lastQuote: z
            .object({
              a: z.number().meta({ description: 'The ask price.' }),
              b: z.number().meta({ description: 'The bid price.' }),
              t: z.int().meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
              x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
            })
            .meta({ description: 'The most recent quote for this ticker.' }),
          min: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' })
                .exactOptional(),
              h: z
                .number()
                .meta({ description: 'The highest price for the symbol in the given time period.' })
                .exactOptional(),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' })
                .exactOptional(),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' })
                .exactOptional(),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' })
                .exactOptional(),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                })
                .exactOptional(),
              v: z
                .number()
                .meta({ description: 'The trading volume of the symbol in the given time period.' })
                .exactOptional(),
            })
            .meta({ description: 'The most recent minute bar for this ticker.' }),
          prevDay: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z.number().meta({ description: 'The volume weighted average price.' }),
            })
            .meta({
              description:
                "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            }),
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          todaysChange: z
            .number()
            .meta({ description: 'The value of the change from the previous day.' }),
          todaysChangePerc: z
            .number()
            .meta({ description: 'The percentage change since the previous day.' }),
          updated: z.int().meta({ description: 'The last updated timestamp.' }),
        })
        .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleGlobalMarketsForexDirectionHandler = defineHandler({
  param: z.object({ direction: z.enum(['gainers', 'losers']) }),
  response: z.intersection(
    z.object({
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      tickers: z
        .array(
          z.object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
              })
              .meta({
                description:
                  'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
              }),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastQuote: z
              .object({
                a: z.number().meta({ description: 'The ask price.' }),
                b: z.number().meta({ description: 'The bid price.' }),
                t: z
                  .int()
                  .meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
                x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
              })
              .meta({ description: 'The most recent quote for this ticker.' }),
            min: z
              .object({
                c: z
                  .number()
                  .meta({ description: 'The close price for the symbol in the given time period.' })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  })
                  .exactOptional(),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  })
                  .exactOptional(),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' })
                  .exactOptional(),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' })
                  .exactOptional(),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' }),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({
                description:
                  "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              }),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' }),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' }),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' }),
            updated: z.int().meta({ description: 'The last updated timestamp.' }),
          }),
        )
        .meta({ description: 'An array of snapshot data for the specified tickers.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleUsMarketsStocksTickersHandler = defineHandler({
  query: z.object({
    tickers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include_otc: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    z.object({
      count: z
        .int()
        .meta({ description: 'The total number of results for this request.' })
        .exactOptional(),
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      tickers: z
        .array(
          z.object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                dv: z
                  .string()
                  .meta({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent daily bar for this ticker.' })
              .exactOptional(),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastQuote: z
              .object({
                P: z.number().meta({ description: 'The ask price.' }),
                S: z.int().meta({ description: 'The ask size in lots.' }),
                p: z.number().meta({ description: 'The bid price.' }),
                s: z.int().meta({ description: 'The bid size in lots.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
              })
              .meta({
                description:
                  'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              })
              .exactOptional(),
            lastTrade: z
              .object({
                c: z
                  .array(z.int().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  }),
                ds: z
                  .string()
                  .meta({
                    description:
                      'The size of the trade including fractional shares, respresented as a string.',
                  }),
                i: z
                  .string()
                  .meta({
                    description:
                      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                  }),
                p: z
                  .number()
                  .meta({
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                  }),
                s: z.int().meta({ description: 'The size (volume) of the trade.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
              })
              .meta({
                description:
                  'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              })
              .exactOptional(),
            min: z
              .object({
                av: z.int().meta({ description: 'The accumulated volume.' }),
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                dav: z
                  .string()
                  .meta({
                    description:
                      'The accumulated volume including fractional shares, respresented as a string.',
                  }),
                dv: z
                  .string()
                  .meta({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' })
              .exactOptional(),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: "The previous day's bar for this ticker." })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' })
              .exactOptional(),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' })
              .exactOptional(),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' })
              .exactOptional(),
            updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
          }),
        )
        .meta({ description: 'An array of snapshot data for the specified tickers.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerHandler = defineHandler({
  param: z.object({ stocksTicker: z.string() }),
  response: z.intersection(
    z.intersection(
      z.object({
        status: z.string().meta({ description: "The status of this request's response." }),
      }),
      z.object({
        request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      }),
    ),
    z.object({
      ticker: z
        .object({
          day: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              dv: z
                .string()
                .meta({
                  description: 'The volume including fractional shares, respresented as a string.',
                })
                .exactOptional(),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              otc: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                })
                .exactOptional(),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z.number().meta({ description: 'The volume weighted average price.' }),
            })
            .meta({ description: 'The most recent daily bar for this ticker.' })
            .exactOptional(),
          fmv: z
            .number()
            .meta({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            })
            .exactOptional(),
          lastQuote: z
            .object({
              P: z.number().meta({ description: 'The ask price.' }),
              S: z.int().meta({ description: 'The ask size in lots.' }),
              p: z.number().meta({ description: 'The bid price.' }),
              s: z.int().meta({ description: 'The bid size in lots.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                }),
            })
            .meta({
              description:
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            })
            .exactOptional(),
          lastTrade: z
            .object({
              c: z
                .array(z.int().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
              ds: z
                .string()
                .meta({
                  description:
                    'The size of the trade including fractional shares, respresented as a string.',
                }),
              i: z
                .string()
                .meta({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
              p: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
              s: z.int().meta({ description: 'The size (volume) of the trade.' }),
              t: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                }),
              x: z
                .int()
                .meta({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
            })
            .meta({
              description:
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            })
            .exactOptional(),
          min: z
            .object({
              av: z.int().meta({ description: 'The accumulated volume.' }),
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              dav: z
                .string()
                .meta({
                  description:
                    'The accumulated volume including fractional shares, respresented as a string.',
                }),
              dv: z
                .string()
                .meta({
                  description: 'The volume including fractional shares, respresented as a string.',
                })
                .exactOptional(),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              n: z
                .int()
                .meta({ description: 'The number of transactions in the aggregate window.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              otc: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                })
                .exactOptional(),
              t: z
                .int()
                .meta({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z.number().meta({ description: 'The volume weighted average price.' }),
            })
            .meta({ description: 'The most recent minute bar for this ticker.' })
            .exactOptional(),
          prevDay: z
            .object({
              c: z
                .number()
                .meta({ description: 'The close price for the symbol in the given time period.' }),
              h: z
                .number()
                .meta({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              l: z
                .number()
                .meta({ description: 'The lowest price for the symbol in the given time period.' }),
              o: z
                .number()
                .meta({ description: 'The open price for the symbol in the given time period.' }),
              otc: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                })
                .exactOptional(),
              v: z
                .number()
                .meta({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              vw: z.number().meta({ description: 'The volume weighted average price.' }),
            })
            .meta({ description: "The previous day's bar for this ticker." })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' })
            .exactOptional(),
          todaysChange: z
            .number()
            .meta({ description: 'The value of the change from the previous day.' })
            .exactOptional(),
          todaysChangePerc: z
            .number()
            .meta({ description: 'The percentage change since the previous day.' })
            .exactOptional(),
          updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
        })
        .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
        .exactOptional(),
    }),
  ),
})

export const getV2SnapshotLocaleUsMarketsStocksDirectionHandler = defineHandler({
  param: z.object({ direction: z.enum(['gainers', 'losers']) }),
  query: z.object({ include_otc: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.object({
      status: z.string().meta({ description: "The status of this request's response." }),
    }),
    z.object({
      tickers: z
        .array(
          z.object({
            day: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                dv: z
                  .string()
                  .meta({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent daily bar for this ticker.' })
              .exactOptional(),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            lastQuote: z
              .object({
                P: z.number().meta({ description: 'The ask price.' }),
                S: z.int().meta({ description: 'The ask size in lots.' }),
                p: z.number().meta({ description: 'The bid price.' }),
                s: z.int().meta({ description: 'The bid size in lots.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
              })
              .meta({
                description:
                  'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              })
              .exactOptional(),
            lastTrade: z
              .object({
                c: z
                  .array(z.int().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  }),
                ds: z
                  .string()
                  .meta({
                    description:
                      'The size of the trade including fractional shares, respresented as a string.',
                  }),
                i: z
                  .string()
                  .meta({
                    description:
                      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                  }),
                p: z
                  .number()
                  .meta({
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                  }),
                s: z.int().meta({ description: 'The size (volume) of the trade.' }),
                t: z
                  .int()
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                  }),
                x: z
                  .int()
                  .meta({
                    description:
                      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
              })
              .meta({
                description:
                  'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              })
              .exactOptional(),
            min: z
              .object({
                av: z.int().meta({ description: 'The accumulated volume.' }),
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                dav: z
                  .string()
                  .meta({
                    description:
                      'The accumulated volume including fractional shares, respresented as a string.',
                  }),
                dv: z
                  .string()
                  .meta({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  })
                  .exactOptional(),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                n: z
                  .int()
                  .meta({ description: 'The number of transactions in the aggregate window.' }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                t: z
                  .int()
                  .meta({
                    description:
                      'The Unix millisecond timestamp for the start of the aggregate window.',
                  }),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: 'The most recent minute bar for this ticker.' })
              .exactOptional(),
            prevDay: z
              .object({
                c: z
                  .number()
                  .meta({
                    description: 'The close price for the symbol in the given time period.',
                  }),
                h: z
                  .number()
                  .meta({
                    description: 'The highest price for the symbol in the given time period.',
                  }),
                l: z
                  .number()
                  .meta({
                    description: 'The lowest price for the symbol in the given time period.',
                  }),
                o: z
                  .number()
                  .meta({ description: 'The open price for the symbol in the given time period.' }),
                otc: z
                  .boolean()
                  .meta({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  })
                  .exactOptional(),
                v: z
                  .number()
                  .meta({
                    description: 'The trading volume of the symbol in the given time period.',
                  }),
                vw: z.number().meta({ description: 'The volume weighted average price.' }),
              })
              .meta({ description: "The previous day's bar for this ticker." })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The exchange symbol that this item is traded under.' })
              .exactOptional(),
            todaysChange: z
              .number()
              .meta({ description: 'The value of the change from the previous day.' })
              .exactOptional(),
            todaysChangePerc: z
              .number()
              .meta({ description: 'The percentage change since the previous day.' })
              .exactOptional(),
            updated: z.int().meta({ description: 'The last updated timestamp.' }).exactOptional(),
          }),
        )
        .meta({ description: 'An array of snapshot data for the specified tickers.' })
        .exactOptional(),
    }),
  ),
})

export const getV2TicksStocksNbboTickerDateHandler = defineHandler({
  param: z.object({ ticker: z.string(), date: z.iso.date() }),
  query: z.object({
    timestamp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    timestampLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    reverse: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      db_latency: z
        .int()
        .meta({ description: 'Latency in milliseconds for the query results from the database.' })
        .exactOptional(),
      results_count: z
        .int()
        .meta({ description: 'The total number of results for this request.' })
        .exactOptional(),
      success: z
        .boolean()
        .meta({ description: 'Whether or not this query was executed successfully.' })
        .exactOptional(),
      ticker: z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
    }),
    z.object({
      results: z
        .array(
          z.intersection(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              f: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                }),
              q: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                }),
              t: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                }),
              y: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                }),
            }),
            z.object({
              P: z.number().meta({ description: 'The ask price.' }),
              S: z
                .int()
                .meta({
                  description:
                    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                }),
              X: z
                .int()
                .meta({
                  description:
                    'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              c: z
                .array(z.int().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
              i: z
                .array(z.int().meta({ description: 'The indicator code.\n' }))
                .meta({
                  description:
                    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                }),
              p: z.number().meta({ description: 'The bid price.' }),
              s: z
                .int()
                .meta({
                  description:
                    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                }),
              x: z
                .int()
                .meta({
                  description:
                    'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              z: z
                .int()
                .meta({
                  description:
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                }),
            }),
          ),
        )
        .exactOptional(),
    }),
  ),
})

export const getV2TicksStocksTradesTickerDateHandler = defineHandler({
  param: z.object({ ticker: z.string(), date: z.iso.date() }),
  query: z.object({
    timestamp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    timestampLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    reverse: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      db_latency: z
        .int()
        .meta({ description: 'Latency in milliseconds for the query results from the database.' })
        .exactOptional(),
      results_count: z
        .int()
        .meta({ description: 'The total number of results for this request.' })
        .exactOptional(),
      success: z
        .boolean()
        .meta({ description: 'Whether or not this query was executed successfully.' })
        .exactOptional(),
      ticker: z
        .string()
        .meta({ description: 'The exchange symbol that this item is traded under.' })
        .exactOptional(),
    }),
    z.object({
      results: z
        .array(
          z.intersection(
            z.object({
              T: z
                .string()
                .meta({ description: 'The exchange symbol that this item is traded under.' }),
              f: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                }),
              q: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                }),
              t: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                }),
              y: z
                .int()
                .meta({
                  description:
                    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                }),
            }),
            z.object({
              c: z
                .array(z.int().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
              e: z.int().meta({ description: 'The trade correction indicator.\n' }),
              i: z
                .string()
                .meta({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
              p: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
              r: z
                .int()
                .meta({
                  description:
                    'The ID for the Trade Reporting Facility where the trade took place.\n',
                }),
              s: z.number().meta({ description: 'The size of a trade (also known as volume).\n' }),
              x: z
                .int()
                .meta({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              z: z
                .int()
                .meta({
                  description:
                    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                }),
            }),
          ),
        )
        .exactOptional(),
    }),
  ),
})

export const getV3QuotesFxTickerHandler = defineHandler({
  param: z.object({ fxTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('timestamp')
      .default('timestamp')
      .meta({ examples: ['timestamp'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          ask_exchange: z.int().meta({ description: 'The ask exchange ID' }).exactOptional(),
          ask_price: z.number().meta({ description: 'The ask price.' }).exactOptional(),
          bid_exchange: z.int().meta({ description: 'The bid exchange ID' }).exactOptional(),
          bid_price: z.number().meta({ description: 'The bid price.' }).exactOptional(),
          participant_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
            }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3QuotesOptionsTickerHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('timestamp')
      .default('timestamp')
      .meta({ examples: ['timestamp'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          ask_exchange: z.int().meta({ description: 'The ask exchange ID' }).exactOptional(),
          ask_price: z.number().meta({ description: 'The ask price.' }).exactOptional(),
          ask_size: z
            .number()
            .meta({
              description:
                'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
            })
            .exactOptional(),
          bid_exchange: z.int().meta({ description: 'The bid exchange ID' }).exactOptional(),
          bid_price: z.number().meta({ description: 'The bid price.' }).exactOptional(),
          bid_size: z
            .number()
            .meta({
              description:
                'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
            })
            .exactOptional(),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            }),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
            }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3QuotesStockTickerHandler = defineHandler({
  param: z.object({ stockTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('timestamp')
      .default('timestamp')
      .meta({ examples: ['timestamp'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          ask_exchange: z.int().meta({ description: 'The ask exchange ID' }).exactOptional(),
          ask_price: z.number().meta({ description: 'The ask price.' }).exactOptional(),
          ask_size: z
            .number()
            .meta({
              description:
                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            })
            .exactOptional(),
          bid_exchange: z.int().meta({ description: 'The bid exchange ID' }).exactOptional(),
          bid_price: z.number().meta({ description: 'The bid price.' }).exactOptional(),
          bid_size: z
            .number()
            .meta({
              description:
                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            })
            .exactOptional(),
          conditions: z
            .array(z.int32().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          indicators: z
            .array(z.int32().meta({ description: 'The indicator code.' }))
            .meta({
              description:
                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
            })
            .exactOptional(),
          participant_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
            }),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
            }),
          tape: z
            .int32()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            })
            .exactOptional(),
          trf_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3ReferenceConditionsHandler = defineHandler({
  query: z.object({
    asset_class: z
      .enum(['stocks', 'options', 'crypto', 'fx'])
      .meta({
        description: 'An identifier for a group of similar financial instruments.',
        examples: ['stocks'],
      })
      .exactOptional(),
    data_type: z
      .enum(['trade', 'bbo', 'nbbo'])
      .meta({ description: 'The type of financial data represented by a data model.' })
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'An identifier used by Massive for this condition. Unique per data type.',
      })
      .exactOptional(),
    sip: z.enum(['CTA', 'UTP', 'OPRA']).meta({ description: 'One of the SIPs.' }).exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum(['asset_class', 'id', 'type', 'name', 'data_types', 'legacy'])
      .default('asset_class')
      .meta({ examples: ['asset_class'] })
      .exactOptional(),
  }),
  response: z
    .object({
      count: z
        .int()
        .meta({ description: 'The total number of results for this request.', examples: [1] }),
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
        .exactOptional(),
      request_id: z
        .string()
        .meta({
          description: 'A request ID assigned by the server.',
          examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
        }),
      results: z
        .array(
          z
            .object({
              abbreviation: z
                .string()
                .meta({ description: 'A commonly-used abbreviation for this condition.' })
                .exactOptional(),
              asset_class: z
                .enum(['stocks', 'options', 'crypto', 'fx'])
                .meta({
                  description: 'An identifier for a group of similar financial instruments.',
                  examples: ['stocks'],
                }),
              data_types: z
                .array(
                  z
                    .enum(['trade', 'bbo', 'nbbo'])
                    .meta({
                      description: 'The type of financial data represented by a data model.',
                    }),
                )
                .meta({ description: 'Data types that this condition applies to.' }),
              description: z
                .string()
                .meta({ description: 'A short description of the semantics of this condition.' })
                .exactOptional(),
              exchange: z
                .int()
                .meta({
                  description:
                    'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                })
                .exactOptional(),
              id: z
                .int()
                .meta({
                  description:
                    'An identifier used by Massive for this condition. Unique per data type.',
                }),
              legacy: z
                .boolean()
                .meta({
                  description:
                    "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of this condition.', examples: ['Acquisition'] }),
              sip_mapping: z
                .object({
                  CTA: z
                    .string()
                    .meta({
                      description: 'Condition code from the Consolidated Tape Association (CTA).',
                    })
                    .exactOptional(),
                  OPRA: z
                    .string()
                    .meta({
                      description:
                        'Condition code from the Options Price Reporting Authority (OPRA).',
                    })
                    .exactOptional(),
                  UTP: z
                    .string()
                    .meta({ description: 'Condition code from UTP Plan (UTP).' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                }),
              type: z
                .enum([
                  'sale_condition',
                  'quote_condition',
                  'sip_generated_flag',
                  'financial_status_indicator',
                  'short_sale_restriction_indicator',
                  'settlement_condition',
                  'market_condition',
                  'trade_thru_exempt',
                ])
                .meta({ description: 'An identifier for a collection of related conditions.' }),
              update_rules: z
                .object({
                  consolidated: z
                    .object({
                      updates_high_low: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not trades with this condition update the high/low.',
                        }),
                      updates_open_close: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not trades with this condition update the open/close.',
                        }),
                      updates_volume: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not trades with this condition update the volume.',
                        }),
                    })
                    .meta({
                      description:
                        'Describes aggregation rules on a consolidated (all exchanges) basis.',
                    }),
                  market_center: z
                    .object({
                      updates_high_low: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not trades with this condition update the high/low.',
                        }),
                      updates_open_close: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not trades with this condition update the open/close.',
                        }),
                      updates_volume: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not trades with this condition update the volume.',
                        }),
                    })
                    .meta({
                      description: 'Describes aggregation rules on a per-market-center basis.',
                    }),
                })
                .meta({ description: 'A list of aggregation rules.' })
                .exactOptional(),
            })
            .meta({
              description:
                'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
            }),
        )
        .meta({ description: 'An array of conditions that match your query.' }),
      status: z
        .string()
        .meta({ description: "The status of this request's response.", examples: ['OK'] }),
    })
    .meta({
      examples: [
        {
          count: 1,
          request_id: '31d59dda-80e5-4721-8496-d0d32a654afe',
          results: [
            {
              asset_class: 'stocks',
              data_types: ['trade'],
              id: 2,
              name: 'Average Price Trade',
              sip_mapping: { CTA: 'B', UTP: 'W' },
              type: 'condition',
              update_rules: {
                consolidated: {
                  updates_high_low: false,
                  updates_open_close: false,
                  updates_volume: true,
                },
                market_center: {
                  updates_high_low: false,
                  updates_open_close: false,
                  updates_volume: true,
                },
              },
            },
          ],
          status: 'OK',
        },
      ],
    }),
})

export const getV3ReferenceDividendsHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    ex_dividend_date: z.iso.date().exactOptional(),
    record_date: z.iso.date().exactOptional(),
    declaration_date: z.iso.date().exactOptional(),
    pay_date: z.iso.date().exactOptional(),
    frequency: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(12),
          z.literal(24),
          z.literal(52),
        ]),
      )
      .exactOptional(),
    cash_amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    dividend_type: z
      .enum(['CD', 'SC', 'LT', 'ST'])
      .meta({
        description:
          'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
      })
      .exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ex_dividend_date.gte': z.iso.date().exactOptional(),
    'ex_dividend_date.gt': z.iso.date().exactOptional(),
    'ex_dividend_date.lte': z.iso.date().exactOptional(),
    'ex_dividend_date.lt': z.iso.date().exactOptional(),
    'record_date.gte': z.iso.date().exactOptional(),
    'record_date.gt': z.iso.date().exactOptional(),
    'record_date.lte': z.iso.date().exactOptional(),
    'record_date.lt': z.iso.date().exactOptional(),
    'declaration_date.gte': z.iso.date().exactOptional(),
    'declaration_date.gt': z.iso.date().exactOptional(),
    'declaration_date.lte': z.iso.date().exactOptional(),
    'declaration_date.lt': z.iso.date().exactOptional(),
    'pay_date.gte': z.iso.date().exactOptional(),
    'pay_date.gt': z.iso.date().exactOptional(),
    'pay_date.lte': z.iso.date().exactOptional(),
    'pay_date.lt': z.iso.date().exactOptional(),
    'cash_amount.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'cash_amount.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'cash_amount.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'cash_amount.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum([
        'ex_dividend_date',
        'pay_date',
        'declaration_date',
        'record_date',
        'cash_amount',
        'ticker',
      ])
      .default('ex_dividend_date')
      .meta({ examples: ['ex_dividend_date'] })
      .exactOptional(),
  }),
  response: z
    .object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
        .exactOptional(),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .array(
          z.object({
            cash_amount: z
              .number()
              .meta({ description: 'The cash amount of the dividend per share owned.' }),
            currency: z
              .string()
              .meta({ description: 'The currency in which the dividend is paid.' })
              .exactOptional(),
            declaration_date: z
              .string()
              .meta({ description: 'The date that the dividend was announced.' })
              .exactOptional(),
            dividend_type: z
              .enum(['CD', 'SC', 'LT', 'ST'])
              .meta({
                description:
                  'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
              }),
            ex_dividend_date: z
              .string()
              .meta({
                description:
                  'The date that the stock first trades without the dividend, determined by the exchange.',
              }),
            frequency: z
              .int()
              .meta({
                description:
                  'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
              }),
            id: z.string().meta({ description: 'The unique identifier of the dividend.' }),
            pay_date: z
              .string()
              .meta({ description: 'The date that the dividend is paid out.' })
              .exactOptional(),
            record_date: z
              .string()
              .meta({
                description:
                  'The date that the stock must be held to receive the dividend, set by the company.',
              })
              .exactOptional(),
            ticker: z.string().meta({ description: 'The ticker symbol of the dividend.' }),
          }),
        )
        .meta({ description: 'An array of results containing the requested data.' })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: "The status of this request's response." })
        .exactOptional(),
    })
    .meta({
      description: 'A list of dividends.',
      examples: [
        {
          next_url:
            'https://api.polygon.io/v3/reference/dividends/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
          request_id: '6a7e466379af0a71039d60cc78e72282',
          results: [
            {
              cash_amount: 0.22,
              declaration_date: '2021-10-28',
              dividend_type: 'CD',
              ex_dividend_date: '2021-11-05',
              frequency: 4,
              id: 'E8e3c4f794613e9205e2f178a36c53fcc57cdabb55e1988c87b33f9e52e221444',
              pay_date: '2021-11-11',
              record_date: '2021-11-08',
              ticker: 'AAPL',
            },
            {
              cash_amount: 0.22,
              declaration_date: '2021-07-27',
              dividend_type: 'CD',
              ex_dividend_date: '2021-08-06',
              frequency: 4,
              id: 'E6436c5475706773f03490acf0b63fdb90b2c72bfeed329a6eb4afc080acd80ae',
              pay_date: '2021-08-12',
              record_date: '2021-08-09',
              ticker: 'AAPL',
            },
          ],
          status: 'OK',
        },
      ],
    }),
})

export const getV3ReferenceExchangesHandler = defineHandler({
  query: z.object({
    asset_class: z
      .enum(['stocks', 'options', 'crypto', 'fx', 'futures'])
      .meta({
        description: 'An identifier for a group of similar financial instruments.',
        examples: ['stocks'],
      })
      .exactOptional(),
    locale: z
      .enum(['us', 'global'])
      .meta({ description: 'An identifier for a geographical location.', examples: ['us'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z
      .int()
      .meta({ description: 'The total number of results for this request.', examples: [1] })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description: 'A request ID assigned by the server.',
        examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
      }),
    results: z
      .array(
        z
          .object({
            acronym: z
              .string()
              .meta({
                description: 'A commonly used abbreviation for this exchange.',
                examples: ['AMEX'],
              })
              .exactOptional(),
            asset_class: z
              .enum(['stocks', 'options', 'crypto', 'fx', 'futures'])
              .meta({
                description: 'An identifier for a group of similar financial instruments.',
                examples: ['stocks'],
              }),
            id: z
              .int()
              .meta({
                description: 'A unique identifier used by Massive for this exchange.',
                examples: [1],
              }),
            locale: z
              .enum(['us', 'global'])
              .meta({
                description: 'An identifier for a geographical location.',
                examples: ['us'],
              }),
            mic: z
              .string()
              .meta({
                description: 'The Market Identifier Code of this exchange (see ISO 10383).',
                examples: ['XASE'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of this exchange.', examples: ['NYSE American, LLC'] }),
            operating_mic: z
              .string()
              .meta({
                description: 'The MIC of the entity that operates this exchange.',
                examples: ['XNYS'],
              })
              .exactOptional(),
            participant_id: z
              .string()
              .meta({
                description: "The ID used by SIP's to represent this exchange.",
                examples: ['A'],
              })
              .exactOptional(),
            type: z
              .enum(['exchange', 'TRF', 'SIP'])
              .meta({ description: 'Represents the type of exchange.', examples: ['exchange'] }),
            url: z
              .string()
              .meta({
                description: "A link to this exchange's website, if one exists.",
                examples: ['https://www.nyse.com/markets/nyse-american'],
              })
              .exactOptional(),
          })
          .meta({ description: 'An entity that reports trades.' }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response.", examples: ['OK'] }),
  }),
})

export const getV3ReferenceOptionsContractsHandler = defineHandler({
  query: z.object({
    underlying_ticker: z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    contract_type: z.enum(['call', 'put']).exactOptional(),
    expiration_date: z.string().exactOptional(),
    as_of: z.string().exactOptional(),
    strike_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    expired: z.stringbool().exactOptional(),
    'underlying_ticker.gte': z.string().exactOptional(),
    'underlying_ticker.gt': z.string().exactOptional(),
    'underlying_ticker.lte': z.string().exactOptional(),
    'underlying_ticker.lt': z.string().exactOptional(),
    'expiration_date.gte': z.string().exactOptional(),
    'expiration_date.gt': z.string().exactOptional(),
    'expiration_date.lte': z.string().exactOptional(),
    'expiration_date.lt': z.string().exactOptional(),
    'strike_price.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum(['ticker', 'underlying_ticker', 'expiration_date', 'strike_price'])
      .default('ticker')
      .meta({ examples: ['ticker'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z
          .object({
            additional_underlyings: z
              .array(
                z.object({
                  amount: z
                    .number()
                    .meta({
                      description:
                        'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'The type of the additional underlying asset, either equity or currency.',
                    })
                    .exactOptional(),
                  underlying: z
                    .string()
                    .meta({ description: 'The name of the additional underlying asset.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
              })
              .exactOptional(),
            cfi: z
              .string()
              .meta({
                description:
                  'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
              })
              .exactOptional(),
            company_ticker: z
              .string()
              .meta({
                description:
                  'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
              })
              .exactOptional(),
            contract_type: z
              .string()
              .meta({
                description:
                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
              })
              .exactOptional(),
            correction: z
              .int()
              .meta({ description: 'The correction number for this option contract.' })
              .exactOptional(),
            exercise_style: z
              .enum(['american', 'european', 'bermudan'])
              .meta({
                description:
                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
              })
              .exactOptional(),
            expiration_date: z
              .string()
              .meta({ description: "The contract's expiration date in YYYY-MM-DD format." })
              .exactOptional(),
            metric: z
              .string()
              .meta({
                description:
                  'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
              })
              .exactOptional(),
            primary_exchange: z
              .string()
              .meta({
                description:
                  'The MIC code of the primary exchange that this contract is listed on.',
              })
              .exactOptional(),
            report_time: z
              .enum(['AM', 'PM'])
              .meta({
                description:
                  'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
              })
              .exactOptional(),
            reporting_period: z
              .string()
              .meta({
                description:
                  'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
              })
              .exactOptional(),
            scale: z
              .int()
              .meta({
                description:
                  'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
              })
              .exactOptional(),
            shares_per_contract: z
              .number()
              .meta({ description: 'The number of shares per contract for this contract.' })
              .exactOptional(),
            strike_price: z
              .number()
              .meta({ description: 'The strike price of the option contract.' })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: 'The ticker for the option contract.' })
              .exactOptional(),
            type: z
              .enum(['standard', 'binary'])
              .meta({
                description:
                  'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
              })
              .exactOptional(),
            underlying_ticker: z
              .string()
              .meta({ description: 'The underlying ticker that the option contract relates to.' })
              .exactOptional(),
            underlying_type: z
              .enum(['kpi', 'equity'])
              .meta({
                description:
                  'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Contains the requested data for the specified options contract.' }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})

export const getV3ReferenceOptionsContractsOptionsTickerHandler = defineHandler({
  param: z.object({ options_ticker: z.string() }),
  query: z.object({ as_of: z.string().exactOptional() }),
  response: z.object({
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .object({
        additional_underlyings: z
          .array(
            z.object({
              amount: z
                .number()
                .meta({
                  description:
                    'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'The type of the additional underlying asset, either equity or currency.',
                })
                .exactOptional(),
              underlying: z
                .string()
                .meta({ description: 'The name of the additional underlying asset.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
          })
          .exactOptional(),
        cfi: z
          .string()
          .meta({
            description:
              'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
          })
          .exactOptional(),
        company_ticker: z
          .string()
          .meta({
            description:
              'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
          })
          .exactOptional(),
        contract_type: z
          .string()
          .meta({
            description:
              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
          })
          .exactOptional(),
        correction: z
          .int()
          .meta({ description: 'The correction number for this option contract.' })
          .exactOptional(),
        exercise_style: z
          .enum(['american', 'european', 'bermudan'])
          .meta({
            description:
              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
          })
          .exactOptional(),
        expiration_date: z
          .string()
          .meta({ description: "The contract's expiration date in YYYY-MM-DD format." })
          .exactOptional(),
        metric: z
          .string()
          .meta({
            description:
              'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
          })
          .exactOptional(),
        primary_exchange: z
          .string()
          .meta({
            description: 'The MIC code of the primary exchange that this contract is listed on.',
          })
          .exactOptional(),
        report_time: z
          .enum(['AM', 'PM'])
          .meta({
            description:
              'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
          })
          .exactOptional(),
        reporting_period: z
          .string()
          .meta({
            description: 'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
          })
          .exactOptional(),
        scale: z
          .int()
          .meta({
            description:
              'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
          })
          .exactOptional(),
        shares_per_contract: z
          .number()
          .meta({ description: 'The number of shares per contract for this contract.' })
          .exactOptional(),
        strike_price: z
          .number()
          .meta({ description: 'The strike price of the option contract.' })
          .exactOptional(),
        ticker: z
          .string()
          .meta({ description: 'The ticker for the option contract.' })
          .exactOptional(),
        type: z
          .enum(['standard', 'binary'])
          .meta({
            description:
              'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
          })
          .exactOptional(),
        underlying_ticker: z
          .string()
          .meta({ description: 'The underlying ticker that the option contract relates to.' })
          .exactOptional(),
        underlying_type: z
          .enum(['kpi', 'equity'])
          .meta({
            description:
              'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Contains the requested data for the specified options contract.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})

export const getV3ReferenceSplitsHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    execution_date: z.iso.date().exactOptional(),
    reverse_split: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'execution_date.gte': z.iso.date().exactOptional(),
    'execution_date.gt': z.iso.date().exactOptional(),
    'execution_date.lte': z.iso.date().exactOptional(),
    'execution_date.lt': z.iso.date().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum(['execution_date', 'ticker'])
      .default('execution_date')
      .meta({ examples: ['execution_date'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          execution_date: z
            .string()
            .meta({
              description:
                'The execution date of the stock split. On this date the stock split was applied.',
            }),
          id: z.string().meta({ description: 'The unique identifier for this stock split.' }),
          split_from: z
            .float32()
            .meta({
              description:
                'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
            }),
          split_to: z
            .float32()
            .meta({
              description:
                'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
            }),
          ticker: z.string().meta({ description: 'The ticker symbol of the stock split.' }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})

export const getV3ReferenceTickersHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
    market: z.enum(['stocks', 'crypto', 'fx', 'otc', 'indices']).exactOptional(),
    exchange: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    cik: z.string().exactOptional(),
    date: z.iso.date().exactOptional(),
    search: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .meta({ examples: [100] })
      .exactOptional(),
    sort: z
      .enum([
        'ticker',
        'name',
        'market',
        'locale',
        'primary_exchange',
        'type',
        'currency_symbol',
        'currency_name',
        'base_currency_symbol',
        'base_currency_name',
        'cik',
        'composite_figi',
        'share_class_figi',
        'last_updated_utc',
        'delisted_utc',
      ])
      .default('ticker')
      .meta({ examples: ['ticker'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z
      .int()
      .meta({ description: 'The total number of results for this request.' })
      .exactOptional(),
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          active: z
            .boolean()
            .meta({
              description:
                'Whether or not the asset is actively traded. False means the asset has been delisted.',
            })
            .exactOptional(),
          base_currency_name: z
            .string()
            .meta({ description: 'The name of the currency that this asset is priced against.' })
            .exactOptional(),
          base_currency_symbol: z
            .string()
            .meta({
              description: 'The ISO 4217 code of the currency that this asset is priced against.',
            })
            .exactOptional(),
          cik: z
            .string()
            .meta({
              description:
                'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
            })
            .exactOptional(),
          composite_figi: z
            .string()
            .meta({
              description:
                'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            })
            .exactOptional(),
          currency_name: z
            .string()
            .meta({ description: 'The name of the currency that this asset is traded with.' })
            .exactOptional(),
          currency_symbol: z
            .string()
            .meta({
              description: 'The ISO 4217 code of the currency that this asset is traded with.',
            })
            .exactOptional(),
          delisted_utc: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The last date that the asset was traded.' })
            .exactOptional(),
          last_updated_utc: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The information is accurate up to this time.' })
            .exactOptional(),
          locale: z.enum(['us', 'global']).meta({ description: 'The locale of the asset.' }),
          market: z
            .enum(['stocks', 'crypto', 'fx', 'otc', 'indices'])
            .meta({ description: 'The market type of the asset.' }),
          name: z
            .string()
            .meta({
              description:
                'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
            }),
          primary_exchange: z
            .string()
            .meta({ description: 'The ISO code of the primary listing exchange for this asset.' })
            .exactOptional(),
          share_class_figi: z
            .string()
            .meta({
              description:
                'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The exchange symbol that this item is traded under.' }),
          type: z
            .string()
            .meta({
              description:
                'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})

export const getV3ReferenceTickersTypesHandler = defineHandler({
  query: z.object({
    asset_class: z
      .enum(['stocks', 'options', 'crypto', 'fx', 'indices'])
      .meta({
        description: 'An identifier for a group of similar financial instruments.',
        examples: ['stocks'],
      })
      .exactOptional(),
    locale: z
      .enum(['us', 'global'])
      .meta({ description: 'An identifier for a geographical location.', examples: ['us'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z
      .int()
      .meta({ description: 'The total number of results for this request.', examples: [1] })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description: 'A request ID assigned by the server.',
        examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
      }),
    results: z
      .array(
        z
          .object({
            asset_class: z
              .enum(['stocks', 'options', 'crypto', 'fx', 'indices'])
              .meta({
                description: 'An identifier for a group of similar financial instruments.',
                examples: ['stocks'],
              }),
            code: z
              .string()
              .meta({
                description: 'A code used by Massive to refer to this ticker type.',
                examples: ['CS'],
              }),
            description: z
              .string()
              .meta({
                description: 'A short description of this ticker type.',
                examples: ['Common Stock'],
              }),
            locale: z
              .enum(['us', 'global'])
              .meta({
                description: 'An identifier for a geographical location.',
                examples: ['us'],
              }),
          })
          .meta({
            description: 'Describes the type of financial instrument represented by a ticker.',
          }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response.", examples: ['OK'] }),
  }),
})

export const getV3ReferenceTickersTickerHandler = defineHandler({
  param: z.object({ ticker: z.string() }),
  query: z.object({ date: z.iso.date().exactOptional() }),
  response: z.object({
    count: z
      .int()
      .meta({ description: 'The total number of results for this request.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .object({
        active: z
          .boolean()
          .meta({
            description:
              'Whether or not the asset is actively traded. False means the asset has been delisted.',
          }),
        address: z
          .object({
            address1: z
              .string()
              .meta({ description: "The first line of the company's headquarters address." })
              .exactOptional(),
            address2: z
              .string()
              .meta({
                description:
                  "The second line of the company's headquarters address, if applicable.",
              })
              .exactOptional(),
            city: z
              .string()
              .meta({ description: "The city of the company's headquarters address." })
              .exactOptional(),
            postal_code: z
              .string()
              .meta({ description: "The postal code of the company's headquarters address." })
              .exactOptional(),
            state: z
              .string()
              .meta({ description: "The state of the company's headquarters address." })
              .exactOptional(),
          })
          .meta({ description: 'Company headquarters address details.' })
          .exactOptional(),
        branding: z
          .object({
            icon_url: z
              .string()
              .meta({
                description:
                  "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
              })
              .exactOptional(),
            logo_url: z
              .string()
              .meta({
                description:
                  'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Provides URLs aiding in visual identification.' })
          .exactOptional(),
        cik: z
          .string()
          .meta({
            description:
              'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
          })
          .exactOptional(),
        composite_figi: z
          .string()
          .meta({
            description:
              'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          })
          .exactOptional(),
        currency_name: z
          .string()
          .meta({ description: 'The name of the currency that this asset is traded with.' }),
        delisted_utc: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last date that the asset was traded.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the company and what they do/offer.' })
          .exactOptional(),
        homepage_url: z
          .string()
          .meta({ description: "The URL of the company's website homepage." })
          .exactOptional(),
        list_date: z
          .string()
          .meta({
            description:
              "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
          })
          .exactOptional(),
        locale: z.enum(['us', 'global']).meta({ description: 'The locale of the asset.' }),
        market: z
          .enum(['stocks', 'crypto', 'fx', 'otc', 'indices'])
          .meta({ description: 'The market type of the asset.' }),
        market_cap: z
          .number()
          .meta({
            description:
              'The most recent close price of the ticker multiplied by weighted outstanding shares.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
          }),
        phone_number: z
          .string()
          .meta({ description: 'The phone number for the company behind this ticker.' })
          .exactOptional(),
        primary_exchange: z
          .string()
          .meta({ description: 'The ISO code of the primary listing exchange for this asset.' })
          .exactOptional(),
        round_lot: z
          .number()
          .meta({ description: 'Round lot size of this security.' })
          .exactOptional(),
        share_class_figi: z
          .string()
          .meta({
            description:
              'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          })
          .exactOptional(),
        share_class_shares_outstanding: z
          .number()
          .meta({
            description:
              'The recorded number of outstanding shares for this particular share class.',
          })
          .exactOptional(),
        sic_code: z
          .string()
          .meta({
            description:
              'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
          })
          .exactOptional(),
        sic_description: z
          .string()
          .meta({ description: "A description of this ticker's SIC code." })
          .exactOptional(),
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' }),
        ticker_root: z
          .string()
          .meta({
            description: 'The root of a specified ticker. For example, the root of BRK.A is BRK.',
          })
          .exactOptional(),
        ticker_suffix: z
          .string()
          .meta({
            description: 'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
          })
          .exactOptional(),
        total_employees: z
          .number()
          .meta({ description: 'The approximate number of employees for the company.' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
          })
          .exactOptional(),
        weighted_shares_outstanding: z
          .number()
          .meta({
            description:
              'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Ticker with details.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})

export const getV3SnapshotHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    type: z.enum(['stocks', 'options', 'crypto', 'fx', 'indices']).exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    'ticker.any_of': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('ticker')
      .default('ticker')
      .meta({ examples: ['ticker'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          break_even_price: z
            .number()
            .meta({
              description:
                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
            })
            .exactOptional(),
          details: z
            .object({
              contract_type: z
                .enum(['put', 'call', 'other'])
                .meta({
                  description:
                    'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                }),
              exercise_style: z
                .enum(['american', 'european', 'bermudan'])
                .meta({
                  description:
                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                }),
              expiration_date: z.iso
                .date()
                .meta({ description: "The contract's expiration date in YYYY-MM-DD format." }),
              shares_per_contract: z
                .number()
                .meta({ description: 'The number of shares per contract for this contract.' }),
              strike_price: z
                .number()
                .meta({ description: 'The strike price of the option contract.' }),
            })
            .meta({ description: 'The details for this contract.' })
            .exactOptional(),
          error: z
            .string()
            .meta({ description: 'The error while looking for this ticker.' })
            .exactOptional(),
          fmv: z
            .number()
            .meta({
              description:
                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            })
            .exactOptional(),
          fmv_last_updated: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
            })
            .exactOptional(),
          greeks: z
            .object({
              delta: z
                .number()
                .meta({
                  description:
                    "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                }),
              gamma: z
                .number()
                .meta({
                  description:
                    'The change in delta per $0.01 change in the price of the underlying asset.',
                }),
              theta: z.number().meta({ description: "The change in the option's price per day." }),
              vega: z
                .number()
                .meta({
                  description: "The change in the option's price per 1% increment in volatility.",
                }),
            })
            .meta({
              description:
                'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
            })
            .exactOptional(),
          implied_volatility: z
            .number()
            .meta({
              description:
                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
            })
            .exactOptional(),
          last_minute: z
            .object({
              close: z.number().meta({ description: 'The closing value for the minute aggreate.' }),
              decimal_volume: z
                .string()
                .meta({
                  description:
                    'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                })
                .exactOptional(),
              high: z.number().meta({ description: 'The highest value for the minute aggregate.' }),
              low: z.number().meta({ description: 'The lowest value for the minute aggregate.' }),
              open: z.number().meta({ description: 'The open value for the minute aggregate.' }),
              transactions: z
                .int32()
                .meta({
                  description:
                    'The number of transactions that took place within the minute aggregate.',
                }),
              volume: z
                .number()
                .meta({ description: 'The trading volume for the minute aggregate.' }),
              vwap: z
                .number()
                .meta({
                  description:
                    'The trading volume weighted average price for the minute aggregate.',
                }),
            })
            .meta({ description: 'The most recent minute aggregate for this stock.' })
            .exactOptional(),
          last_quote: z
            .object({
              ask: z.number().meta({ description: 'The ask price.' }),
              ask_exchange: z
                .int()
                .meta({
                  description:
                    'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                })
                .exactOptional(),
              ask_size: z
                .number()
                .meta({
                  description:
                    'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
                })
                .exactOptional(),
              bid: z.number().meta({ description: 'The bid price.' }),
              bid_exchange: z
                .int()
                .meta({
                  description:
                    'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                })
                .exactOptional(),
              bid_size: z
                .number()
                .meta({
                  description:
                    'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
                })
                .exactOptional(),
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'The nanosecond timestamp of when this information was updated.',
                }),
              midpoint: z
                .number()
                .meta({ description: 'The average of the bid and ask price.' })
                .exactOptional(),
              timeframe: z
                .enum(['DELAYED', 'REAL-TIME'])
                .meta({ description: 'The time relevance of the data.' }),
            })
            .meta({
              description:
                'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
            })
            .exactOptional(),
          last_trade: z
            .object({
              conditions: z
                .array(z.int32().meta({ description: 'The condition code.' }))
                .meta({
                  description:
                    'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                })
                .exactOptional(),
              decimal_size: z
                .string()
                .meta({
                  description:
                    'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                })
                .exactOptional(),
              exchange: z
                .int()
                .meta({
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
                })
                .exactOptional(),
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'The nanosecond timestamp of when this information was updated.',
                })
                .exactOptional(),
              participant_timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                })
                .exactOptional(),
              price: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                }),
              sip_timestamp: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                })
                .exactOptional(),
              size: z.int32().meta({ description: 'The size of a trade (also known as volume).' }),
              timeframe: z
                .enum(['DELAYED', 'REAL-TIME'])
                .meta({ description: 'The time relevance of the data.' })
                .exactOptional(),
            })
            .meta({
              description:
                'The most recent quote for this contract. This is only returned if your current plan includes trades.',
            })
            .exactOptional(),
          last_updated: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The nanosecond timestamp of when this information was updated.' })
            .exactOptional(),
          market_status: z
            .string()
            .meta({
              description:
                'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
            })
            .exactOptional(),
          message: z
            .string()
            .meta({ description: 'The error message while looking for this ticker.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of this contract.' }).exactOptional(),
          open_interest: z
            .number()
            .meta({
              description: 'The quantity of this contract held at the end of the last trading day.',
            })
            .exactOptional(),
          session: z
            .object({
              change: z
                .number()
                .meta({
                  description:
                    'The value of the price change for the asset from the previous trading day.',
                })
                .exactOptional(),
              change_percent: z
                .number()
                .meta({
                  description:
                    'The percent of the price change for the asset from the previous trading day.',
                })
                .exactOptional(),
              close: z
                .number()
                .meta({ description: 'The closing price of the asset for the day.' })
                .exactOptional(),
              decimal_volume: z
                .string()
                .meta({
                  description:
                    'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
                })
                .exactOptional(),
              early_trading_change: z
                .number()
                .meta({
                  description:
                    "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
                })
                .exactOptional(),
              early_trading_change_percent: z
                .number()
                .meta({
                  description: "Today's early trading change as a percentage of `previous_close`.",
                })
                .exactOptional(),
              high: z
                .number()
                .meta({ description: 'The highest price of the asset for the day.' })
                .exactOptional(),
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                })
                .exactOptional(),
              late_trading_change: z
                .number()
                .meta({
                  description:
                    "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
                })
                .exactOptional(),
              late_trading_change_percent: z
                .number()
                .meta({
                  description: "Today's late trading change as a percentage of today's `close`.",
                })
                .exactOptional(),
              low: z
                .number()
                .meta({ description: 'The lowest price of the asset for the day.' })
                .exactOptional(),
              open: z
                .number()
                .meta({ description: 'The open price of the asset for the day.' })
                .exactOptional(),
              overnight_trading_change: z
                .number()
                .meta({
                  description:
                    "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
                })
                .exactOptional(),
              overnight_trading_change_percent: z
                .number()
                .meta({
                  description:
                    "Today's overnight trading change as a percentage of `previous_close`.",
                })
                .exactOptional(),
              previous_close: z
                .number()
                .meta({
                  description:
                    "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
                })
                .exactOptional(),
              price: z
                .number()
                .meta({
                  description: 'The price of the most recent trade or bid price for this asset.',
                })
                .exactOptional(),
              regular_trading_change: z
                .number()
                .meta({
                  description:
                    "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
                })
                .exactOptional(),
              regular_trading_change_percent: z
                .number()
                .meta({
                  description:
                    "Today's regular trading change as a percentage of `previous_close`.",
                })
                .exactOptional(),
              volume: z
                .number()
                .meta({
                  description:
                    'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
                })
                .exactOptional(),
              vwap: z
                .number()
                .meta({
                  description:
                    "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
            })
            .exactOptional(),
          ticker: z.string().meta({ description: 'The ticker symbol for the asset.' }),
          timeframe: z
            .enum(['DELAYED', 'REAL-TIME'])
            .meta({ description: 'The time relevance of the data.' })
            .exactOptional(),
          type: z
            .enum(['stocks', 'options', 'fx', 'crypto', 'indices'])
            .meta({ description: 'The asset class for this ticker.' })
            .exactOptional(),
          underlying_asset: z
            .object({
              change_to_break_even: z
                .number()
                .meta({ description: 'The change in price for the contract to break even.' }),
              last_updated: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'The nanosecond timestamp of when this information was updated.',
                })
                .exactOptional(),
              price: z
                .number()
                .meta({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                })
                .exactOptional(),
              ticker: z
                .string()
                .meta({ description: "The ticker symbol for the contract's underlying asset." }),
              timeframe: z
                .enum(['DELAYED', 'REAL-TIME'])
                .meta({ description: 'The time relevance of the data.' })
                .exactOptional(),
              value: z
                .number()
                .meta({ description: 'The value of the underlying index.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
            })
            .exactOptional(),
          value: z.number().meta({ description: 'Value of Index.' }).exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3SnapshotIndicesHandler = defineHandler({
  query: z.object({
    'ticker.any_of': z.string().exactOptional(),
    ticker: z.string().exactOptional(),
    'ticker.gte': z.string().exactOptional(),
    'ticker.gt': z.string().exactOptional(),
    'ticker.lte': z.string().exactOptional(),
    'ticker.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('ticker')
      .default('ticker')
      .meta({ examples: ['ticker'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z.object({
          error: z
            .string()
            .meta({ description: 'The error while looking for this ticker.' })
            .exactOptional(),
          last_updated: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The nanosecond timestamp of when this information was updated.' })
            .exactOptional(),
          market_status: z
            .string()
            .meta({ description: 'The market status for the market that trades this ticker.' })
            .exactOptional(),
          message: z
            .string()
            .meta({ description: 'The error message while looking for this ticker.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of Index.' }).exactOptional(),
          session: z
            .object({
              change: z
                .number()
                .meta({
                  description:
                    'The value of the change for the index from the previous trading day.',
                })
                .exactOptional(),
              change_percent: z
                .number()
                .meta({
                  description:
                    'The percent of the change for the index from the previous trading day.',
                })
                .exactOptional(),
              close: z
                .number()
                .meta({ description: 'The closing value for the index of the day.' })
                .exactOptional(),
              high: z
                .number()
                .meta({ description: 'The highest value for the index of the day.' })
                .exactOptional(),
              low: z
                .number()
                .meta({ description: 'The lowest value for the index of the day.' })
                .exactOptional(),
              open: z
                .number()
                .meta({ description: 'The open value for the index of the day.' })
                .exactOptional(),
              previous_close: z
                .number()
                .meta({ description: 'The closing value for the index of previous trading day.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
            })
            .exactOptional(),
          ticker: z.string().meta({ description: 'Ticker of asset queried.' }),
          timeframe: z
            .enum(['DELAYED', 'REAL-TIME'])
            .meta({ description: 'The time relevance of the data.' })
            .exactOptional(),
          type: z.literal('indices').meta({ description: 'The indices market.' }).exactOptional(),
          value: z.number().meta({ description: 'Value of Index.' }).exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3SnapshotOptionsUnderlyingAssetHandler = defineHandler({
  param: z.object({ underlyingAsset: z.string() }),
  query: z.object({
    strike_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    expiration_date: z.string().exactOptional(),
    contract_type: z.enum(['call', 'put']).exactOptional(),
    'strike_price.gte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.gt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.lte': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'strike_price.lt': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'expiration_date.gte': z.string().exactOptional(),
    'expiration_date.gt': z.string().exactOptional(),
    'expiration_date.lte': z.string().exactOptional(),
    'expiration_date.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum(['ticker', 'expiration_date', 'strike_price'])
      .default('ticker')
      .meta({ examples: ['ticker'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .array(
        z
          .object({
            break_even_price: z
              .number()
              .meta({
                description:
                  'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
              }),
            day: z
              .object({
                change: z
                  .number()
                  .meta({
                    description:
                      'The value of the price change for the contract from the previous trading day.',
                  }),
                change_percent: z
                  .number()
                  .meta({
                    description:
                      'The percent of the price change for the contract from the previous trading day.',
                  }),
                close: z
                  .number()
                  .meta({ description: 'The closing price for the contract of the day.' }),
                high: z
                  .number()
                  .meta({ description: 'The highest price for the contract of the day.' }),
                last_updated: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'The nanosecond timestamp of when this information was updated.',
                  })
                  .exactOptional(),
                low: z
                  .number()
                  .meta({ description: 'The lowest price for the contract of the day.' }),
                open: z
                  .number()
                  .meta({ description: 'The open price for the contract of the day.' }),
                previous_close: z
                  .number()
                  .meta({
                    description: 'The closing price for the contract of previous trading day.',
                  }),
                volume: z
                  .number()
                  .meta({ description: 'The trading volume for the contract of the day.' }),
                vwap: z
                  .number()
                  .meta({
                    description:
                      'The trading volume weighted average price for the contract of the day.',
                  }),
              })
              .meta({ description: 'The most recent daily bar for this contract.' }),
            details: z
              .object({
                contract_type: z
                  .enum(['put', 'call', 'other'])
                  .meta({
                    description:
                      'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                  }),
                exercise_style: z
                  .enum(['american', 'european', 'bermudan'])
                  .meta({
                    description:
                      'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                  }),
                expiration_date: z.iso
                  .date()
                  .meta({ description: "The contract's expiration date in YYYY-MM-DD format." }),
                shares_per_contract: z
                  .number()
                  .meta({ description: 'The number of shares per contract for this contract.' }),
                strike_price: z
                  .number()
                  .meta({ description: 'The strike price of the option contract.' }),
                ticker: z.string().meta({ description: 'The ticker symbol for the asset.' }),
              })
              .meta({ description: 'The details for this contract.' }),
            fmv: z
              .number()
              .meta({
                description:
                  'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              })
              .exactOptional(),
            fmv_last_updated: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
              })
              .exactOptional(),
            greeks: z
              .object({
                delta: z
                  .number()
                  .meta({
                    description:
                      "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                  }),
                gamma: z
                  .number()
                  .meta({
                    description:
                      'The change in delta per $0.01 change in the price of the underlying asset.',
                  }),
                theta: z
                  .number()
                  .meta({ description: "The change in the option's price per day." }),
                vega: z
                  .number()
                  .meta({
                    description: "The change in the option's price per 1% increment in volatility.",
                  }),
              })
              .meta({
                description:
                  'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
              })
              .exactOptional(),
            implied_volatility: z
              .number()
              .meta({
                description:
                  "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
              })
              .exactOptional(),
            last_quote: z
              .object({
                ask: z.number().meta({ description: 'The ask price.' }),
                ask_exchange: z
                  .number()
                  .meta({
                    description:
                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  })
                  .exactOptional(),
                ask_size: z.number().meta({ description: 'The ask size.' }),
                bid: z.number().meta({ description: 'The bid price.' }),
                bid_exchange: z
                  .number()
                  .meta({
                    description:
                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  })
                  .exactOptional(),
                bid_size: z.number().meta({ description: 'The bid size.' }),
                last_updated: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'The nanosecond timestamp of when this information was updated.',
                  })
                  .exactOptional(),
                midpoint: z.number().meta({ description: 'The average of the bid and ask price.' }),
                timeframe: z
                  .enum(['DELAYED', 'REAL-TIME'])
                  .meta({ description: 'The time relevance of the data.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
              }),
            last_trade: z
              .object({
                conditions: z
                  .array(z.int32().meta({ description: 'The condition code.' }))
                  .meta({
                    description:
                      'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                  })
                  .exactOptional(),
                exchange: z
                  .int()
                  .meta({
                    description:
                      'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                price: z
                  .number()
                  .meta({
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                  }),
                sip_timestamp: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                  }),
                size: z
                  .int32()
                  .meta({ description: 'The size of a trade (also known as volume).' }),
                timeframe: z
                  .enum(['DELAYED', 'REAL-TIME'])
                  .meta({ description: 'The time relevance of the data.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The most recent trade for this contract. This is only returned if your current plan includes trades.',
              })
              .exactOptional(),
            open_interest: z
              .number()
              .meta({
                description:
                  'The quantity of this contract held at the end of the last trading day.',
              }),
            underlying_asset: z
              .object({
                change_to_break_even: z
                  .number()
                  .meta({ description: 'The change in price for the contract to break even.' }),
                last_updated: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'The nanosecond timestamp of when this information was updated.',
                  })
                  .exactOptional(),
                price: z
                  .number()
                  .meta({
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                  })
                  .exactOptional(),
                ticker: z
                  .string()
                  .meta({ description: "The ticker symbol for the contract's underlying asset." }),
                timeframe: z
                  .enum(['DELAYED', 'REAL-TIME'])
                  .meta({ description: 'The time relevance of the data.' })
                  .exactOptional(),
                value: z
                  .number()
                  .meta({ description: 'The value of the underlying index.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
              }),
          })
          .meta({
            description: 'Contains the requested snapshot data for the specified contract.',
          }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3SnapshotOptionsUnderlyingAssetOptionContractHandler = defineHandler({
  param: z.object({ underlyingAsset: z.string(), optionContract: z.string() }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    results: z
      .object({
        break_even_price: z
          .number()
          .meta({
            description:
              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
          }),
        day: z
          .object({
            change: z
              .number()
              .meta({
                description:
                  'The value of the price change for the contract from the previous trading day.',
              }),
            change_percent: z
              .number()
              .meta({
                description:
                  'The percent of the price change for the contract from the previous trading day.',
              }),
            close: z
              .number()
              .meta({ description: 'The closing price for the contract of the day.' }),
            high: z
              .number()
              .meta({ description: 'The highest price for the contract of the day.' }),
            last_updated: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'The nanosecond timestamp of when this information was updated.',
              })
              .exactOptional(),
            low: z.number().meta({ description: 'The lowest price for the contract of the day.' }),
            open: z.number().meta({ description: 'The open price for the contract of the day.' }),
            previous_close: z
              .number()
              .meta({ description: 'The closing price for the contract of previous trading day.' }),
            volume: z
              .number()
              .meta({ description: 'The trading volume for the contract of the day.' }),
            vwap: z
              .number()
              .meta({
                description:
                  'The trading volume weighted average price for the contract of the day.',
              }),
          })
          .meta({ description: 'The most recent daily bar for this contract.' }),
        details: z
          .object({
            contract_type: z
              .enum(['put', 'call', 'other'])
              .meta({
                description:
                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
              }),
            exercise_style: z
              .enum(['american', 'european', 'bermudan'])
              .meta({
                description:
                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
              }),
            expiration_date: z.iso
              .date()
              .meta({ description: "The contract's expiration date in YYYY-MM-DD format." }),
            shares_per_contract: z
              .number()
              .meta({ description: 'The number of shares per contract for this contract.' }),
            strike_price: z
              .number()
              .meta({ description: 'The strike price of the option contract.' }),
            ticker: z.string().meta({ description: 'The ticker symbol for the asset.' }),
          })
          .meta({ description: 'The details for this contract.' }),
        fmv: z
          .number()
          .meta({
            description:
              'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          })
          .exactOptional(),
        fmv_last_updated: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
          })
          .exactOptional(),
        greeks: z
          .object({
            delta: z
              .number()
              .meta({
                description:
                  "The change in the option's price per $0.01 increment in the price of the underlying asset.",
              }),
            gamma: z
              .number()
              .meta({
                description:
                  'The change in delta per $0.01 change in the price of the underlying asset.',
              }),
            theta: z.number().meta({ description: "The change in the option's price per day." }),
            vega: z
              .number()
              .meta({
                description: "The change in the option's price per 1% increment in volatility.",
              }),
          })
          .meta({
            description:
              'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
          })
          .exactOptional(),
        implied_volatility: z
          .number()
          .meta({
            description:
              "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
          })
          .exactOptional(),
        last_quote: z
          .object({
            ask: z.number().meta({ description: 'The ask price.' }),
            ask_exchange: z
              .number()
              .meta({
                description:
                  'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              })
              .exactOptional(),
            ask_size: z.number().meta({ description: 'The ask size.' }),
            bid: z.number().meta({ description: 'The bid price.' }),
            bid_exchange: z
              .number()
              .meta({
                description:
                  'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              })
              .exactOptional(),
            bid_size: z.number().meta({ description: 'The bid size.' }),
            last_updated: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'The nanosecond timestamp of when this information was updated.',
              })
              .exactOptional(),
            midpoint: z.number().meta({ description: 'The average of the bid and ask price.' }),
            timeframe: z
              .enum(['DELAYED', 'REAL-TIME'])
              .meta({ description: 'The time relevance of the data.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
          }),
        last_trade: z
          .object({
            conditions: z
              .array(z.int32().meta({ description: 'The condition code.' }))
              .meta({
                description:
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              })
              .exactOptional(),
            exchange: z
              .int()
              .meta({
                description:
                  'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              }),
            price: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              }),
            sip_timestamp: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              }),
            size: z.int32().meta({ description: 'The size of a trade (also known as volume).' }),
            timeframe: z
              .enum(['DELAYED', 'REAL-TIME'])
              .meta({ description: 'The time relevance of the data.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The most recent trade for this contract. This is only returned if your current plan includes trades.',
          })
          .exactOptional(),
        open_interest: z
          .number()
          .meta({
            description: 'The quantity of this contract held at the end of the last trading day.',
          }),
        underlying_asset: z
          .object({
            change_to_break_even: z
              .number()
              .meta({ description: 'The change in price for the contract to break even.' }),
            last_updated: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'The nanosecond timestamp of when this information was updated.',
              })
              .exactOptional(),
            price: z
              .number()
              .meta({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
              })
              .exactOptional(),
            ticker: z
              .string()
              .meta({ description: "The ticker symbol for the contract's underlying asset." }),
            timeframe: z
              .enum(['DELAYED', 'REAL-TIME'])
              .meta({ description: 'The time relevance of the data.' })
              .exactOptional(),
            value: z
              .number()
              .meta({ description: 'The value of the underlying index.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
          }),
      })
      .meta({ description: 'Contains the requested snapshot data for the specified contract.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3TradesCryptoTickerHandler = defineHandler({
  param: z.object({ cryptoTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('timestamp')
      .default('timestamp')
      .meta({ examples: ['timestamp'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          conditions: z
            .array(z.int32().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          exchange: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          id: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
            })
            .exactOptional(),
          participant_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({
              description: 'The price of the trade in the base currency of the crypto pair.',
            }),
          received_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy timestamp of when the tick was received by Massive.',
            })
            .exactOptional(),
          size: z.number().meta({ description: 'The size of a trade (also known as volume).' }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3TradesOptionsTickerHandler = defineHandler({
  param: z.object({ optionsTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('timestamp')
      .default('timestamp')
      .meta({ examples: ['timestamp'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          conditions: z
            .array(z.int32().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          correction: z
            .int()
            .meta({ description: 'The trade correction indicator.' })
            .exactOptional(),
          exchange: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          id: z
            .string()
            .meta({
              description:
                'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
            })
            .exactOptional(),
          participant_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
            }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
            })
            .exactOptional(),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            }),
          size: z.number().meta({ description: 'The size of a trade (also known as volume).' }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getV3TradesStockTickerHandler = defineHandler({
  param: z.object({ stockTicker: z.string() }),
  query: z.object({
    timestamp: z.string().exactOptional(),
    'timestamp.gte': z.string().exactOptional(),
    'timestamp.gt': z.string().exactOptional(),
    'timestamp.lte': z.string().exactOptional(),
    'timestamp.lt': z.string().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['asc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      )
      .default(1000)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .literal('timestamp')
      .default('timestamp')
      .meta({ examples: ['timestamp'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          conditions: z
            .array(z.int32().meta({ description: 'The condition code.' }))
            .meta({
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            })
            .exactOptional(),
          correction: z
            .int()
            .meta({ description: 'The trade correction indicator.' })
            .exactOptional(),
          decimal_size: z
            .string()
            .meta({
              description:
                'The size of the trade including the fractional component. This is represented as a decimal string.',
            }),
          exchange: z
            .int()
            .meta({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
          id: z
            .string()
            .meta({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            }),
          participant_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            }),
          sequence_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
            }),
          sip_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
            }),
          size: z.number().meta({ description: 'The size of a trade (also known as volume).' }),
          tape: z
            .int32()
            .meta({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            })
            .exactOptional(),
          trf_id: z
            .int()
            .meta({
              description: 'The ID for the Trade Reporting Facility where the trade took place.',
            })
            .exactOptional(),
          trf_timestamp: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  }),
})

export const getVXReferenceIposHandler = defineHandler({
  query: z.object({
    ticker: z.string().exactOptional(),
    us_code: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    listing_date: z.iso.date().exactOptional(),
    ipo_status: z
      .enum([
        'direct_listing_process',
        'history',
        'new',
        'pending',
        'postponed',
        'rumor',
        'withdrawn',
      ])
      .exactOptional(),
    'listing_date.gte': z.iso.date().exactOptional(),
    'listing_date.gt': z.iso.date().exactOptional(),
    'listing_date.lte': z.iso.date().exactOptional(),
    'listing_date.lt': z.iso.date().exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['desc'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    sort: z
      .enum([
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
      ])
      .default('listing_date')
      .meta({ examples: ['listing_date'] })
      .exactOptional(),
  }),
  response: z.object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .array(
        z.object({
          announced_date: z.iso
            .date()
            .meta({
              description: 'The date when the IPO event was announced.',
              examples: ['2023-01-01'],
            })
            .exactOptional(),
          currency_code: z
            .string()
            .meta({ description: 'Underlying currency of the security.', examples: ['USD'] })
            .exactOptional(),
          final_issue_price: z
            .float32()
            .meta({
              description:
                'The price set by the company and its underwriters before the IPO goes live.',
              examples: [14.5],
            })
            .exactOptional(),
          highest_offer_price: z
            .float32()
            .meta({
              description:
                'The highest price within the IPO price range that the company might use to price the shares.',
              examples: [20],
            })
            .exactOptional(),
          ipo_status: z
            .enum([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ])
            .meta({
              description:
                'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
              examples: ['history'],
            }),
          isin: z
            .string()
            .meta({
              description:
                'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
              examples: ['US0378331005'],
            })
            .exactOptional(),
          issuer_name: z
            .string()
            .meta({ description: 'Name of issuer.', examples: ['Apple Inc.'] }),
          last_updated: z.iso
            .date()
            .meta({
              description: 'The date when the IPO event was last modified.',
              examples: ['2023-01-02'],
            }),
          listing_date: z.iso
            .date()
            .meta({
              description: 'First trading date for the newly listed entity.',
              examples: ['2023-02-01'],
            })
            .exactOptional(),
          lot_size: z
            .number()
            .meta({
              description:
                'The minimum number of shares that can be bought or sold in a single transaction.',
              examples: [100],
            })
            .exactOptional(),
          lowest_offer_price: z
            .float32()
            .meta({
              description:
                'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
              examples: [10],
            })
            .exactOptional(),
          max_shares_offered: z
            .number()
            .meta({
              description:
                'The upper limit of the shares that the company is offering to investors.',
              examples: [1000],
            })
            .exactOptional(),
          min_shares_offered: z
            .number()
            .meta({
              description:
                'The lower limit of shares that the company is willing to sell in the IPO.',
              examples: [1000],
            })
            .exactOptional(),
          primary_exchange: z
            .string()
            .meta({
              description:
                'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
              examples: ['XNAS'],
            })
            .exactOptional(),
          security_description: z
            .string()
            .meta({
              description: 'Description of the security.',
              examples: ['Ordinary Shares - Class A'],
            })
            .exactOptional(),
          security_type: z
            .string()
            .meta({
              description:
                'The classification of the stock. For example, "CS" stands for Common Stock.',
              examples: ['CS'],
            }),
          shares_outstanding: z
            .number()
            .meta({
              description:
                'The total number of shares that the company has issued and are held by investors.',
              examples: [1000000],
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The ticker symbol of the IPO event.', examples: ['TSLA'] }),
          total_offer_size: z
            .float32()
            .meta({
              description: 'The total amount raised by the company for IPO.',
              examples: [1000000],
            })
            .exactOptional(),
          us_code: z
            .string()
            .meta({
              description:
                'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
              examples: [37833100],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})

export const getVXReferenceTickersIdEventsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ types: z.string().exactOptional() }),
  response: z.object({
    request_id: z
      .string()
      .meta({ description: 'A request id assigned by the server.' })
      .exactOptional(),
    results: z
      .object({
        events: z
          .array(
            z.xor([
              z.object({
                date: z.iso.date().meta({ description: 'The date the event took place' }),
                event_type: z
                  .string()
                  .meta({ description: 'The type of historical event for the asset' }),
                ticker_change: z
                  .object({
                    ticker: z.string().meta({ description: 'A ticker symbol' }).exactOptional(),
                  })
                  .meta({ description: 'Details about a ticker change' })
                  .exactOptional(),
              }),
            ]),
          )
          .meta({ description: 'An array of event containing the requested data.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the asset.' }).exactOptional(),
      })
      .meta({ description: 'Contains the requested event data for the specified ticker.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: "The status of this request's response." })
      .exactOptional(),
  }),
})
