import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AdjustedSchema = z
  .boolean()
  .meta({ description: 'Whether or not this response was adjusted for splits.' })
  .meta({ ref: 'Adjusted' })

export type Adjusted = z.infer<typeof AdjustedSchema>

export const AskExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .meta({ ref: 'AskExchangeId' })

export type AskExchangeId = z.infer<typeof AskExchangeIdSchema>

export const AskPriceSchema = z
  .number()
  .meta({ description: 'The ask price.' })
  .meta({ ref: 'AskPrice' })

export type AskPrice = z.infer<typeof AskPriceSchema>

export const AskSizeSchema = z
  .int()
  .meta({
    description:
      'The ask size. This represents the number of shares sellers are offering at the given ask price.',
  })
  .meta({ ref: 'AskSize' })

export type AskSize = z.infer<typeof AskSizeSchema>

export const BidExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .meta({ ref: 'BidExchangeId' })

export type BidExchangeId = z.infer<typeof BidExchangeIdSchema>

export const BidPriceSchema = z
  .number()
  .meta({ description: 'The bid price.' })
  .meta({ ref: 'BidPrice' })

export type BidPrice = z.infer<typeof BidPriceSchema>

export const BidSizeSchema = z
  .int()
  .meta({
    description:
      'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
  })
  .meta({ ref: 'BidSize' })

export type BidSize = z.infer<typeof BidSizeSchema>

export const CloseSchema = z
  .number()
  .meta({ description: 'The close price for the symbol in the given time period.' })
  .meta({ ref: 'Close' })

export type Close = z.infer<typeof CloseSchema>

export const CloseIndicesSchema = z
  .number()
  .meta({ description: 'The close value for the symbol in the given time period.' })
  .meta({ ref: 'CloseIndices' })

export type CloseIndices = z.infer<typeof CloseIndicesSchema>

export const CompanySchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'Indicates if the security is actively listed.  If false, this means the company is no longer listed and cannot be traded.',
      })
      .exactOptional(),
    bloomberg: z
      .string()
      .meta({ description: 'The Bloomberg guid for the symbol.' })
      .exactOptional(),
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
        description:
          'The phone number for the company. This is usually a corporate contact number.',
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
      .array(
        z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
      )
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
  .meta({ ref: 'Company' })

export type Company = z.infer<typeof CompanySchema>

export const ConditionTypeMapSchema = z
  .object({
    condition: z
      .string()
      .meta({
        description:
          'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConditionTypeMap' })

export type ConditionTypeMap = z.infer<typeof ConditionTypeMapSchema>

export const ConditionsSchema = z
  .array(z.int().meta({ description: 'The condition code.' }))
  .meta({
    description:
      'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
  })
  .meta({ ref: 'Conditions' })

export type Conditions = z.infer<typeof ConditionsSchema>

export const ConditionsCryptoSchema = z
  .array(z.int().meta({ description: 'The condition code.' }))
  .meta({
    description:
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  })
  .meta({ ref: 'ConditionsCrypto' })

export type ConditionsCrypto = z.infer<typeof ConditionsCryptoSchema>

export const CountSchema = z
  .int()
  .meta({ description: 'The total number of results for this request.' })
  .meta({ ref: 'Count' })

export type Count = z.infer<typeof CountSchema>

export const CryptoExchangeSchema = z
  .array(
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
  .meta({ ref: 'CryptoExchange' })

export type CryptoExchange = z.infer<typeof CryptoExchangeSchema>

export const CryptoGroupedResultsSchema = z
  .object({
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
  })
  .meta({ ref: 'CryptoGroupedResults' })

export type CryptoGroupedResults = z.infer<typeof CryptoGroupedResultsSchema>

export const CryptoHistoricTradesSchema = z
  .object({
    day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
    map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
    msLatency: z.int().meta({ description: 'The milliseconds of latency for the query results.' }),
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
  })
  .meta({ ref: 'CryptoHistoricTrades' })

export type CryptoHistoricTrades = z.infer<typeof CryptoHistoricTradesSchema>

export const CryptoLastTradeSchema = z
  .object({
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
    symbol: z
      .string()
      .meta({ description: 'The symbol pair that was evaluated from the request.' }),
  })
  .meta({ ref: 'CryptoLastTrade' })

export type CryptoLastTrade = z.infer<typeof CryptoLastTradeSchema>

export const CryptoOpenCloseSchema = z
  .object({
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
  })
  .meta({ ref: 'CryptoOpenClose' })

export type CryptoOpenClose = z.infer<typeof CryptoOpenCloseSchema>

export const CryptoSnapshotMinuteSchema = z
  .object({
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
    o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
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
  .meta({ ref: 'CryptoSnapshotMinute' })

export type CryptoSnapshotMinute = z.infer<typeof CryptoSnapshotMinuteSchema>

export const CryptoSnapshotTickerSchema = z
  .object({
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
      })
      .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
      .exactOptional(),
  })
  .meta({ ref: 'CryptoSnapshotTicker' })

export type CryptoSnapshotTicker = z.infer<typeof CryptoSnapshotTickerSchema>

export const CryptoSnapshotTickerFullBookSchema = z
  .object({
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
  })
  .meta({ ref: 'CryptoSnapshotTickerFullBook' })

export type CryptoSnapshotTickerFullBook = z.infer<typeof CryptoSnapshotTickerFullBookSchema>

export const CryptoSnapshotTickersSchema = z
  .object({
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
        }),
      )
      .meta({ description: 'An array of snapshot data for the specified tickers.' })
      .exactOptional(),
  })
  .meta({ ref: 'CryptoSnapshotTickers' })

export type CryptoSnapshotTickers = z.infer<typeof CryptoSnapshotTickersSchema>

export const CryptoTickSchema = z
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
  })
  .meta({ ref: 'CryptoTick' })

export type CryptoTick = z.infer<typeof CryptoTickSchema>

export const CryptoTradeExchangeSchema = z
  .int()
  .meta({
    description:
      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  })
  .meta({ ref: 'CryptoTradeExchange' })

export type CryptoTradeExchange = z.infer<typeof CryptoTradeExchangeSchema>

export const DateSchema = z
  .xor([z.iso.datetime({ offset: true }), z.iso.date()])
  .meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const ExchangeSchema = z
  .array(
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
  .meta({ ref: 'Exchange' })

export type Exchange = z.infer<typeof ExchangeSchema>

export const ExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .meta({ ref: 'ExchangeId' })

export type ExchangeId = z.infer<typeof ExchangeIdSchema>

export const FinancialSchema = z
  .object({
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
  .meta({ ref: 'Financial' })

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
  .meta({ ref: 'Financials' })

export type Financials = z.infer<typeof FinancialsSchema>

export const FmvSchema = z
  .number()
  .meta({
    description:
      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
  })
  .meta({ ref: 'Fmv' })

export type Fmv = z.infer<typeof FmvSchema>

export const ForexConversionSchema = z
  .object({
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
  .meta({ ref: 'ForexConversion' })

export type ForexConversion = z.infer<typeof ForexConversionSchema>

export const ForexExchangeIdSchema = z
  .int()
  .meta({
    description:
      'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  })
  .meta({ ref: 'ForexExchangeId' })

export type ForexExchangeId = z.infer<typeof ForexExchangeIdSchema>

export const ForexGroupedResultsSchema = z
  .object({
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
  })
  .meta({ ref: 'ForexGroupedResults' })

export type ForexGroupedResults = z.infer<typeof ForexGroupedResultsSchema>

export const ForexHistoricTradesSchema = z
  .object({
    day: z.iso.date().meta({ description: 'The date that was evaluated from the request.' }),
    map: z.object({}).meta({ description: 'A map for shortened result keys.' }),
    msLatency: z.int().meta({ description: 'The milliseconds of latency for the query results.' }),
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
  })
  .meta({ ref: 'ForexHistoricTrades' })

export type ForexHistoricTrades = z.infer<typeof ForexHistoricTradesSchema>

export const ForexPairLastQuoteSchema = z
  .object({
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
    symbol: z
      .string()
      .meta({ description: 'The symbol pair that was evaluated from the request.' }),
  })
  .meta({ ref: 'ForexPairLastQuote' })

export type ForexPairLastQuote = z.infer<typeof ForexPairLastQuoteSchema>

export const ForexPreviousCloseSchema = z
  .object({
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
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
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
  })
  .meta({ ref: 'ForexPreviousClose' })

export type ForexPreviousClose = z.infer<typeof ForexPreviousCloseSchema>

export const ForexSnapshotLastQuoteSchema = z
  .object({
    a: z.number().meta({ description: 'The ask price.' }),
    b: z.number().meta({ description: 'The bid price.' }),
    t: z.int().meta({ description: 'The millisecond accuracy timestamp of the quote.' }),
    x: z.int().meta({ description: 'The exchange ID on which this quote happened.' }),
  })
  .meta({ ref: 'ForexSnapshotLastQuote' })

export type ForexSnapshotLastQuote = z.infer<typeof ForexSnapshotLastQuoteSchema>

export const ForexSnapshotPrevDaySchema = z
  .object({
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
    v: z
      .number()
      .meta({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: z.number().meta({ description: 'The volume weighted average price.' }),
  })
  .meta({ ref: 'ForexSnapshotPrevDay' })

export type ForexSnapshotPrevDay = z.infer<typeof ForexSnapshotPrevDaySchema>

export const ForexSnapshotTickerSchema = z
  .object({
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
      })
      .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
      .exactOptional(),
  })
  .meta({ ref: 'ForexSnapshotTicker' })

export type ForexSnapshotTicker = z.infer<typeof ForexSnapshotTickerSchema>

export const ForexSnapshotTickersSchema = z
  .object({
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
        }),
      )
      .meta({ description: 'An array of snapshot data for the specified tickers.' })
      .exactOptional(),
  })
  .meta({ ref: 'ForexSnapshotTickers' })

export type ForexSnapshotTickers = z.infer<typeof ForexSnapshotTickersSchema>

export const ForexTickerResultsSchema = z
  .object({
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
          vw: z
            .number()
            .meta({ description: 'The volume weighted average price.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
  })
  .meta({ ref: 'ForexTickerResults' })

export type ForexTickerResults = z.infer<typeof ForexTickerResultsSchema>

export const HighSchema = z
  .number()
  .meta({ description: 'The highest price for the symbol in the given time period.' })
  .meta({ ref: 'High' })

export type High = z.infer<typeof HighSchema>

export const HighIndicesSchema = z
  .number()
  .meta({ description: 'The highest value for the symbol in the given time period.' })
  .meta({ ref: 'HighIndices' })

export type HighIndices = z.infer<typeof HighIndicesSchema>

export const IndexAggsBaseSchema = z
  .object({
    queryCount: z
      .int()
      .meta({
        description: 'The number of aggregates (minute or day) used to generate the response.',
      }),
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    resultsCount: z.int().meta({ description: 'The total number of results for this request.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  })
  .meta({ ref: 'IndexAggsBase' })

export type IndexAggsBase = z.infer<typeof IndexAggsBaseSchema>

export const IndicatorsSchema = z
  .array(z.int().meta({ description: 'The indicator code.\n' }))
  .meta({
    description:
      'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
  })
  .meta({ ref: 'Indicators' })

export type Indicators = z.infer<typeof IndicatorsSchema>

export const IndicesGroupedResultsSchema = z
  .object({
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
  .meta({ ref: 'IndicesGroupedResults' })

export type IndicesGroupedResults = z.infer<typeof IndicesGroupedResultsSchema>

export const IndicesOpenCloseSchema = z
  .object({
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
  })
  .meta({ ref: 'IndicesOpenClose' })

export type IndicesOpenClose = z.infer<typeof IndicesOpenCloseSchema>

export const IndicesPreviousCloseResultsSchema = z
  .object({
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
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
            }),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
  })
  .meta({ ref: 'IndicesPreviousCloseResults' })

export type IndicesPreviousCloseResults = z.infer<typeof IndicesPreviousCloseResultsSchema>

export const IndicesTickerResultsSchema = z
  .object({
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
  .meta({ ref: 'IndicesTickerResults' })

export type IndicesTickerResults = z.infer<typeof IndicesTickerResultsSchema>

export const LocalesSchema = z
  .object({
    results: z
      .array(
        z.object({
          locale: z.string().meta({ description: 'An abbreviated country name.' }).exactOptional(),
          name: z.string().meta({ description: 'The name of the country.' }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Locales' })

export type Locales = z.infer<typeof LocalesSchema>

export const LowSchema = z
  .number()
  .meta({ description: 'The lowest price for the symbol in the given time period.' })
  .meta({ ref: 'Low' })

export type Low = z.infer<typeof LowSchema>

export const LowIndicesSchema = z
  .number()
  .meta({ description: 'The lowest value for the symbol in the given time period.' })
  .meta({ ref: 'LowIndices' })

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
  .meta({ ref: 'Map' })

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
  .meta({ ref: 'MarketHoliday' })

export type MarketHoliday = z.infer<typeof MarketHolidaySchema>

export const MarketStatusSchema = z
  .object({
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
      .exactOptional(),
    market: z
      .string()
      .meta({ description: 'The status of the market as a whole.' })
      .exactOptional(),
    serverTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The current time of the server.' })
      .exactOptional(),
  })
  .meta({ ref: 'MarketStatus' })

export type MarketStatus = z.infer<typeof MarketStatusSchema>

export const MarketsSchema = z
  .object({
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
  .meta({ ref: 'Markets' })

export type Markets = z.infer<typeof MarketsSchema>

export const MsLatencySchema = z
  .int()
  .meta({ description: 'The milliseconds of latency for the query results.' })
  .meta({ ref: 'MsLatency' })

export type MsLatency = z.infer<typeof MsLatencySchema>

export const NewsSchema = z
  .array(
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
  .meta({ ref: 'News' })

export type News = z.infer<typeof NewsSchema>

export const NumberOfItemsSchema = z
  .int()
  .meta({ description: 'The number of transactions in the aggregate window.' })
  .meta({ ref: 'NumberOfItems' })

export type NumberOfItems = z.infer<typeof NumberOfItemsSchema>

export const OTCSchema = z
  .boolean()
  .meta({
    description:
      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  })
  .meta({ ref: 'OTC' })

export type OTC = z.infer<typeof OTCSchema>

export const OpenSchema = z
  .number()
  .meta({ description: 'The open price for the symbol in the given time period.' })
  .meta({ ref: 'Open' })

export type Open = z.infer<typeof OpenSchema>

export const OpenIndicesSchema = z
  .number()
  .meta({ description: 'The open value for the symbol in the given time period.' })
  .meta({ ref: 'OpenIndices' })

export type OpenIndices = z.infer<typeof OpenIndicesSchema>

export const PaginationHooksBaseSchema = z
  .object({
    next_url: z
      .string()
      .meta({ description: 'If present, this value can be used to fetch the next page of data.' })
      .exactOptional(),
  })
  .meta({ ref: 'PaginationHooksBase' })

export type PaginationHooksBase = z.infer<typeof PaginationHooksBaseSchema>

export const PreviousCloseResultsSchema = z
  .object({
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
              description: 'The Unix millisecond timestamp for the start of the aggregate window.',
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
  })
  .meta({ ref: 'PreviousCloseResults' })

export type PreviousCloseResults = z.infer<typeof PreviousCloseResultsSchema>

export const PriceSchema = z
  .number()
  .meta({
    description:
      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
  })
  .meta({ ref: 'Price' })

export type Price = z.infer<typeof PriceSchema>

export const QueryCountSchema = z
  .int()
  .meta({ description: 'The number of aggregates (minute or day) used to generate the response.' })
  .meta({ ref: 'QueryCount' })

export type QueryCount = z.infer<typeof QueryCountSchema>

export const RatingSectionSchema = z
  .object({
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
  .meta({ ref: 'RatingSection' })

export type RatingSection = z.infer<typeof RatingSectionSchema>

export const RequestIDSchema = z
  .string()
  .meta({ description: 'A request id assigned by the server.' })
  .meta({ ref: 'RequestID' })

export type RequestID = z.infer<typeof RequestIDSchema>

export const RequestIdBaseSchema = z
  .object({ request_id: z.string().meta({ description: 'A request id assigned by the server.' }) })
  .meta({ ref: 'RequestIdBase' })

export type RequestIdBase = z.infer<typeof RequestIdBaseSchema>

export const SequenceNumberSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
  })
  .meta({ ref: 'SequenceNumber' })

export type SequenceNumber = z.infer<typeof SequenceNumberSchema>

export const SizeSchema = z
  .number()
  .meta({ description: 'The size of a trade (also known as volume).\n' })
  .meta({ ref: 'Size' })

export type Size = z.infer<typeof SizeSchema>

export const SnapshotMinOHLCVSchema = z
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
  .meta({ ref: 'SnapshotMinOHLCV' })

export type SnapshotMinOHLCV = z.infer<typeof SnapshotMinOHLCVSchema>

export const SnapshotOHLCVSchema = z
  .object({
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
    v: z
      .number()
      .meta({ description: 'The trading volume of the symbol in the given time period.' }),
  })
  .meta({ ref: 'SnapshotOHLCV' })

export type SnapshotOHLCV = z.infer<typeof SnapshotOHLCVSchema>

export const SnapshotOHLCVVWSchema = z
  .object({
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
    v: z
      .number()
      .meta({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: z.number().meta({ description: 'The volume weighted average price.' }),
  })
  .meta({ ref: 'SnapshotOHLCVVW' })

export type SnapshotOHLCVVW = z.infer<typeof SnapshotOHLCVVWSchema>

export const SnapshotOHLCVVWOtcSchema = z
  .object({
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    dv: z
      .string()
      .meta({ description: 'The volume including fractional shares, respresented as a string.' })
      .exactOptional(),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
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
  .meta({ ref: 'SnapshotOHLCVVWOtc' })

export type SnapshotOHLCVVWOtc = z.infer<typeof SnapshotOHLCVVWOtcSchema>

export const StandardBaseSchema = z
  .intersection(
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
  .meta({ ref: 'StandardBase' })

export type StandardBase = z.infer<typeof StandardBaseSchema>

export const StatusSchema = z
  .string()
  .meta({ description: "The status of this request's response." })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const StatusBaseSchema = z
  .object({ status: z.string().meta({ description: "The status of this request's response." }) })
  .meta({ ref: 'StatusBase' })

export type StatusBase = z.infer<typeof StatusBaseSchema>

export const StatusCountBaseSchema = z
  .object({
    count: z
      .int()
      .meta({ description: 'The total number of results for this request.' })
      .exactOptional(),
    status: z.string().meta({ description: "The status of this request's response." }),
  })
  .meta({ ref: 'StatusCountBase' })

export type StatusCountBase = z.infer<typeof StatusCountBaseSchema>

export const StockSymbolSchema = z
  .string()
  .meta({ description: 'The exchange symbol that this item is traded under.' })
  .meta({ ref: 'StockSymbol' })

export type StockSymbol = z.infer<typeof StockSymbolSchema>

export const StocksGroupedResultsSchema = z
  .object({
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
  })
  .meta({ ref: 'StocksGroupedResults' })

export type StocksGroupedResults = z.infer<typeof StocksGroupedResultsSchema>

export const StocksOpenCloseSchema = z
  .object({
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
  })
  .meta({ ref: 'StocksOpenClose' })

export type StocksOpenClose = z.infer<typeof StocksOpenCloseSchema>

export const StocksSnapshotLastQuoteSchema = z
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
  .meta({ ref: 'StocksSnapshotLastQuote' })

export type StocksSnapshotLastQuote = z.infer<typeof StocksSnapshotLastQuoteSchema>

export const StocksSnapshotMinuteSchema = z
  .object({
    av: z.int().meta({ description: 'The accumulated volume.' }),
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    dav: z
      .string()
      .meta({
        description:
          'The accumulated volume including fractional shares, respresented as a string.',
      }),
    dv: z
      .string()
      .meta({ description: 'The volume including fractional shares, respresented as a string.' })
      .exactOptional(),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    n: z.int().meta({ description: 'The number of transactions in the aggregate window.' }),
    o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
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
  .meta({ ref: 'StocksSnapshotMinute' })

export type StocksSnapshotMinute = z.infer<typeof StocksSnapshotMinuteSchema>

export const StocksSnapshotMinuteOTCSchema = z
  .object({
    av: z.int().meta({ description: 'The accumulated volume.' }),
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    dav: z
      .string()
      .meta({
        description:
          'The accumulated volume including fractional shares, respresented as a string.',
      }),
    dv: z
      .string()
      .meta({ description: 'The volume including fractional shares, respresented as a string.' })
      .exactOptional(),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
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
      .meta({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    v: z
      .number()
      .meta({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: z.number().meta({ description: 'The volume weighted average price.' }),
  })
  .meta({ ref: 'StocksSnapshotMinuteOTC' })

export type StocksSnapshotMinuteOTC = z.infer<typeof StocksSnapshotMinuteOTCSchema>

export const StocksSnapshotPrevDaySchema = z
  .object({
    c: z.number().meta({ description: 'The close price for the symbol in the given time period.' }),
    h: z
      .number()
      .meta({ description: 'The highest price for the symbol in the given time period.' }),
    l: z
      .number()
      .meta({ description: 'The lowest price for the symbol in the given time period.' }),
    o: z.number().meta({ description: 'The open price for the symbol in the given time period.' }),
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
  .meta({ ref: 'StocksSnapshotPrevDay' })

export type StocksSnapshotPrevDay = z.infer<typeof StocksSnapshotPrevDaySchema>

export const StocksSnapshotTickerSchema = z
  .object({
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
      })
      .meta({ description: 'Contains the requested snapshot data for the specified ticker.' })
      .exactOptional(),
  })
  .meta({ ref: 'StocksSnapshotTicker' })

export type StocksSnapshotTicker = z.infer<typeof StocksSnapshotTickerSchema>

export const StocksSnapshotTickersSchema = z
  .object({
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
        }),
      )
      .meta({ description: 'An array of snapshot data for the specified tickers.' })
      .exactOptional(),
  })
  .meta({ ref: 'StocksSnapshotTickers' })

export type StocksSnapshotTickers = z.infer<typeof StocksSnapshotTickersSchema>

export const StocksTickerResultsOTCSchema = z
  .object({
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
          vw: z
            .number()
            .meta({ description: 'The volume weighted average price.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
  })
  .meta({ ref: 'StocksTickerResultsOTC' })

export type StocksTickerResultsOTC = z.infer<typeof StocksTickerResultsOTCSchema>

export const StocksV2BaseSchema = z
  .object({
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
  .meta({ ref: 'StocksV2Base' })

export type StocksV2Base = z.infer<typeof StocksV2BaseSchema>

export const StocksV2NBBOSchema = z
  .intersection(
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
  .meta({ ref: 'StocksV2NBBO' })

export type StocksV2NBBO = z.infer<typeof StocksV2NBBOSchema>

export const StocksV2NBBOsSchema = z
  .object({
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
  .meta({ ref: 'StocksV2NBBOs' })

export type StocksV2NBBOs = z.infer<typeof StocksV2NBBOsSchema>

export const StocksV2TradeSchema = z
  .intersection(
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
  .meta({ ref: 'StocksV2Trade' })

export type StocksV2Trade = z.infer<typeof StocksV2TradeSchema>

export const StocksV2TradesSchema = z
  .object({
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
  })
  .meta({ ref: 'StocksV2Trades' })

export type StocksV2Trades = z.infer<typeof StocksV2TradesSchema>

export const SymbolPairSchema = z
  .string()
  .meta({ description: 'The symbol pair that was evaluated from the request.' })
  .meta({ ref: 'SymbolPair' })

export type SymbolPair = z.infer<typeof SymbolPairSchema>

export const TapeSchema = z
  .int()
  .meta({
    description:
      'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
  })
  .meta({ ref: 'Tape' })

export type Tape = z.infer<typeof TapeSchema>

export const TickerBaseSchema = z
  .object({
    ticker: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
  })
  .meta({ ref: 'TickerBase' })

export type TickerBase = z.infer<typeof TickerBaseSchema>

export const TickerResultsSchema = z
  .object({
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
          vw: z
            .number()
            .meta({ description: 'The volume weighted average price.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of results containing the requested data.' })
      .exactOptional(),
  })
  .meta({ ref: 'TickerResults' })

export type TickerResults = z.infer<typeof TickerResultsSchema>

export const TickerSymbolSchema = z
  .string()
  .meta({ description: 'The exchange symbol that this item is traded under.' })
  .meta({ ref: 'TickerSymbol' })

export type TickerSymbol = z.infer<typeof TickerSymbolSchema>

export const TimestampSchema = z
  .int()
  .meta({ description: 'The Unix millisecond timestamp for the start of the aggregate window.' })
  .meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampExchangeSchema = z
  .int()
  .meta({
    description:
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  })
  .meta({ ref: 'TimestampExchange' })

export type TimestampExchange = z.infer<typeof TimestampExchangeSchema>

export const TimestampSIPSchema = z
  .int()
  .meta({
    description:
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  })
  .meta({ ref: 'TimestampSIP' })

export type TimestampSIP = z.infer<typeof TimestampSIPSchema>

export const TimestampTRFSchema = z
  .int()
  .meta({
    description:
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  })
  .meta({ ref: 'TimestampTRF' })

export type TimestampTRF = z.infer<typeof TimestampTRFSchema>

export const TodaysChangeSchema = z
  .number()
  .meta({ description: 'The value of the change from the previous day.' })
  .meta({ ref: 'TodaysChange' })

export type TodaysChange = z.infer<typeof TodaysChangeSchema>

export const TodaysChangePercSchema = z
  .number()
  .meta({ description: 'The percentage change since the previous day.' })
  .meta({ ref: 'TodaysChangePerc' })

export type TodaysChangePerc = z.infer<typeof TodaysChangePercSchema>

export const TradeDetailsMapItemSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the trade detail item' }).exactOptional(),
    type: z.string().meta({ description: 'Actual type of the trade detail item' }).exactOptional(),
  })
  .meta({ ref: 'TradeDetailsMapItem' })

export type TradeDetailsMapItem = z.infer<typeof TradeDetailsMapItemSchema>

export const TradeExchangeSchema = z
  .int()
  .meta({ description: 'The exchange that this trade happened on.' })
  .meta({ ref: 'TradeExchange' })

export type TradeExchange = z.infer<typeof TradeExchangeSchema>

export const TradeIdSchema = z
  .string()
  .meta({
    description:
      'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
  })
  .meta({ ref: 'TradeId' })

export type TradeId = z.infer<typeof TradeIdSchema>

export const UpdatedSchema = z
  .int()
  .meta({ description: 'The last updated timestamp.' })
  .meta({ ref: 'Updated' })

export type Updated = z.infer<typeof UpdatedSchema>

export const V1LastBaseSchema = z
  .object({
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
    symbol: z.string().meta({ description: 'The exchange symbol that this item is traded under.' }),
  })
  .meta({ ref: 'V1LastBase' })

export type V1LastBase = z.infer<typeof V1LastBaseSchema>

export const V2AggsBaseSchema = z
  .object({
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
  .meta({ ref: 'V2AggsBase' })

export type V2AggsBase = z.infer<typeof V2AggsBaseSchema>

export const V2LastBaseSchema = z
  .object({
    request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
    status: z.string().meta({ description: "The status of this request's response." }),
  })
  .meta({ ref: 'V2LastBase' })

export type V2LastBase = z.infer<typeof V2LastBaseSchema>

export const V2TicksBaseSchema = z
  .object({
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
  .meta({ ref: 'V2TicksBase' })

export type V2TicksBase = z.infer<typeof V2TicksBaseSchema>

export const VolumeSchema = z
  .number()
  .meta({ description: 'The trading volume of the symbol in the given time period.' })
  .meta({ ref: 'Volume' })

export type Volume = z.infer<typeof VolumeSchema>

export const VolumeWeightSchema = z
  .number()
  .meta({ description: 'The volume weighted average price.' })
  .meta({ ref: 'VolumeWeight' })

export type VolumeWeight = z.infer<typeof VolumeWeightSchema>

export const AggregateAdjustedParamsSchema = resolver(z.stringbool())
export const AggregateDateParamsSchema = resolver(z.string())
export const AggregateLimitMax50000ParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const AggregateMultiplierParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const AggregateSortParamsSchema = resolver(z.enum(['asc', 'desc']))
export const AggregateTimeFromParamsSchema = resolver(z.string())
export const AggregateTimeToParamsSchema = resolver(z.string())
export const AggregateTimespanParamsSchema = resolver(
  z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
)
export const CryptoTickerPathParamParamsSchema = resolver(z.string())
export const CryptoTickersQueryParamParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ForexTickerPathParamParamsSchema = resolver(z.string())
export const ForexTickersQueryParamParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const GeneralTickerPathParamParamsSchema = resolver(z.string())
export const IncludeOTCParamsSchema = resolver(z.stringbool())
export const IndicesAggregateTimeFromParamsSchema = resolver(z.string())
export const IndicesAggregateTimeToParamsSchema = resolver(z.string())
export const IndicesTickerPathParamParamsSchema = resolver(z.string())
export const LimitMax10000ParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const LimitMax50000ParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const LimitNoMaxParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const OptionsTickerPathParamParamsSchema = resolver(z.string())
export const ReverseOrderParamsSchema = resolver(z.stringbool())
export const SnapshotDirectionParamsSchema = resolver(z.enum(['gainers', 'losers']))
export const StocksTickerPathParamParamsSchema = resolver(z.string())
export const TickersQueryParamParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' }

export const ConflictResponse = { description: 'Parameter is invalid or incorrect.' }
export const DefaultErrorResponse = { description: 'Unexpected error' }
export const NotFoundResponse = { description: 'The specified resource was not found' }
export const UnauthorizedResponse = {
  description: 'Unauthorized - Check our API Key and account status',
}
