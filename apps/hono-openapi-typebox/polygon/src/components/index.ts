import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AdjustedSchema = Type.Boolean({
  ref: 'Adjusted',
  description: 'Whether or not this response was adjusted for splits.',
})

export type Adjusted = Static<typeof AdjustedSchema>

export const AskExchangeIdSchema = Type.Integer({
  ref: 'AskExchangeId',
  description:
    'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export type AskExchangeId = Static<typeof AskExchangeIdSchema>

export const AskPriceSchema = Type.Number({ ref: 'AskPrice', description: 'The ask price.' })

export type AskPrice = Static<typeof AskPriceSchema>

export const AskSizeSchema = Type.Integer({
  ref: 'AskSize',
  description:
    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
})

export type AskSize = Static<typeof AskSizeSchema>

export const BidExchangeIdSchema = Type.Integer({
  ref: 'BidExchangeId',
  description:
    'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export type BidExchangeId = Static<typeof BidExchangeIdSchema>

export const BidPriceSchema = Type.Number({ ref: 'BidPrice', description: 'The bid price.' })

export type BidPrice = Static<typeof BidPriceSchema>

export const BidSizeSchema = Type.Integer({
  ref: 'BidSize',
  description:
    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
})

export type BidSize = Static<typeof BidSizeSchema>

export const CloseSchema = Type.Number({
  ref: 'Close',
  description: 'The close price for the symbol in the given time period.',
})

export type Close = Static<typeof CloseSchema>

export const CloseIndicesSchema = Type.Number({
  ref: 'CloseIndices',
  description: 'The close value for the symbol in the given time period.',
})

export type CloseIndices = Static<typeof CloseIndicesSchema>

export const CompanySchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the security is actively listed.  If false, this means the company is no longer listed and cannot be traded.',
      }),
    ),
    bloomberg: Type.Optional(Type.String({ description: 'The Bloomberg guid for the symbol.' })),
    ceo: Type.Optional(Type.String({ description: "The name of the company's current CEO." })),
    cik: Type.Optional(
      Type.String({ description: 'The official CIK guid used for SEC database/filings.' }),
    ),
    country: Type.Optional(
      Type.String({ description: 'The country in which the company is registered.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description of the company and what they do/offer.' }),
    ),
    employees: Type.Optional(
      Type.Integer({ description: 'The approximate number of employees for the company.' }),
    ),
    exchange: Type.Optional(Type.String({ description: "The symbol's primary exchange." })),
    exchangeSymbol: Type.Optional(
      Type.String({ description: "The exchange code (id) of the symbol's primary exchange." }),
    ),
    figi: Type.Optional(
      Type.String({
        description:
          'The OpenFigi project guid for the symbol. (<a rel="nofollow" target="_blank" href="https://openfigi.com/">https://openfigi.com/</a>)',
      }),
    ),
    hq_address: Type.Optional(
      Type.String({ description: "The street address for the company's headquarters." }),
    ),
    hq_country: Type.Optional(
      Type.String({ description: "The country in which the company's headquarters is located." }),
    ),
    hq_state: Type.Optional(
      Type.String({ description: "The state in which the company's headquarters is located." }),
    ),
    industry: Type.Optional(
      Type.String({ description: 'The industry in which the company operates.' }),
    ),
    lei: Type.Optional(
      Type.String({
        description:
          'The Legal Entity Identifier (LEI) guid for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Legal_Entity_Identifier">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
      }),
    ),
    listdate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date that the symbol was listed on the exchange.',
      }),
    ),
    logo: Type.Optional(Type.String({ description: "The URL of the entity's logo." })),
    marketcap: Type.Optional(
      Type.Integer({ description: 'The current market cap for the company.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the company/entity.' })),
    phone: Type.Optional(
      Type.String({
        description:
          'The phone number for the company. This is usually a corporate contact number.',
      }),
    ),
    sector: Type.Optional(
      Type.String({ description: 'The sector of the indsutry in which the symbol operates.' }),
    ),
    sic: Type.Optional(
      Type.Integer({
        description:
          'Standard Industrial Classification (SIC) id for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Standard_Industrial_Classification">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
      }),
    ),
    similar: Type.Optional(
      Type.Array(
        Type.String({ description: 'The exchange symbol that this item is traded under.' }),
        { description: 'A list of ticker symbols for similar companies.' },
      ),
    ),
    symbol: Type.Optional(
      Type.String({ description: 'The exchange symbol that this item is traded under.' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'A list of words related to the company.' })),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type or class of the security.  (<a alt="Full List of Ticker Types" href="https://massive.com/docs/rest/stocks/tickers/ticker-types">Full List of Ticker Types</a>)',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The last time this company record was updated.',
      }),
    ),
    url: Type.Optional(Type.String({ description: "The URL of the company's website" })),
  },
  { ref: 'Company' },
)

export type Company = Static<typeof CompanySchema>

export const ConditionTypeMapSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.String({
        description:
          'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
      }),
    ),
  },
  { ref: 'ConditionTypeMap' },
)

export type ConditionTypeMap = Static<typeof ConditionTypeMapSchema>

export const ConditionsSchema = Type.Array(Type.Integer({ description: 'The condition code.' }), {
  ref: 'Conditions',
  description:
    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
})

export type Conditions = Static<typeof ConditionsSchema>

export const ConditionsCryptoSchema = Type.Array(
  Type.Integer({ description: 'The condition code.' }),
  {
    ref: 'ConditionsCrypto',
    description:
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  },
)

export type ConditionsCrypto = Static<typeof ConditionsCryptoSchema>

export const CountSchema = Type.Integer({
  ref: 'Count',
  description: 'The total number of results for this request.',
})

export type Count = Static<typeof CountSchema>

export const CryptoExchangeSchema = Type.Array(
  Type.Object({
    id: Type.Integer({
      description:
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    }),
    market: Type.String({
      description: 'Market data type this exchange contains ( crypto only currently )',
    }),
    name: Type.String({ description: 'Name of the exchange' }),
    type: Type.String({ description: 'Type of exchange feed' }),
    url: Type.String({ description: 'URL of this exchange' }),
  }),
  { ref: 'CryptoExchange' },
)

export type CryptoExchange = Static<typeof CryptoExchangeSchema>

export const CryptoGroupedResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the end of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'CryptoGroupedResults' },
)

export type CryptoGroupedResults = Static<typeof CryptoGroupedResultsSchema>

export const CryptoHistoricTradesSchema = Type.Object(
  {
    day: Type.String({
      format: 'date',
      description: 'The date that was evaluated from the request.',
    }),
    map: Type.Object({}, { description: 'A map for shortened result keys.' }),
    msLatency: Type.Integer({ description: 'The milliseconds of latency for the query results.' }),
    symbol: Type.String({ description: 'The symbol pair that was evaluated from the request.' }),
    ticks: Type.Array(
      Type.Object({
        c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        }),
        i: Type.String({
          description:
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        }),
        p: Type.Number({
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        }),
        s: Type.Number({ description: 'The size of a trade (also known as volume).\n' }),
        t: Type.Integer({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        x: Type.Integer({
          description:
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        }),
      }),
    ),
  },
  { ref: 'CryptoHistoricTrades' },
)

export type CryptoHistoricTrades = Static<typeof CryptoHistoricTradesSchema>

export const CryptoLastTradeSchema = Type.Object(
  {
    last: Type.Optional(
      Type.Object({
        conditions: Type.Array(Type.Integer({ description: 'The condition code.' }), {
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        }),
        exchange: Type.Integer({
          description:
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        }),
        price: Type.Number({
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        }),
        size: Type.Number({ description: 'The size of a trade (also known as volume).\n' }),
        timestamp: Type.Integer({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
    ),
    symbol: Type.String({ description: 'The symbol pair that was evaluated from the request.' }),
  },
  { ref: 'CryptoLastTrade' },
)

export type CryptoLastTrade = Static<typeof CryptoLastTradeSchema>

export const CryptoOpenCloseSchema = Type.Object(
  {
    close: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    closingTrades: Type.Array(
      Type.Object({
        c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        }),
        i: Type.String({
          description:
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        }),
        p: Type.Number({
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        }),
        s: Type.Number({ description: 'The size of a trade (also known as volume).\n' }),
        t: Type.Integer({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        x: Type.Integer({
          description:
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        }),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
    day: Type.String({ format: 'date', description: 'The date requested.' }),
    isUTC: Type.Boolean({ description: 'Whether or not the timestamps are in UTC timezone.' }),
    open: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    openTrades: Type.Array(
      Type.Object({
        c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
          description:
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        }),
        i: Type.String({
          description:
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        }),
        p: Type.Number({
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        }),
        s: Type.Number({ description: 'The size of a trade (also known as volume).\n' }),
        t: Type.Integer({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        x: Type.Integer({
          description:
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        }),
      }),
      { description: 'An array of results containing the requested data.' },
    ),
    symbol: Type.String({ description: 'The symbol pair that was evaluated from the request.' }),
  },
  { ref: 'CryptoOpenClose' },
)

export type CryptoOpenClose = Static<typeof CryptoOpenCloseSchema>

export const CryptoSnapshotMinuteSchema = Type.Object(
  {
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    n: Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    t: Type.Integer({
      description: 'The Unix millisecond timestamp for the start of the aggregate window.',
    }),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: Type.Number({ description: 'The volume weighted average price.' }),
  },
  { ref: 'CryptoSnapshotMinute' },
)

export type CryptoSnapshotMinute = Static<typeof CryptoSnapshotMinuteSchema>

export const CryptoSnapshotTickerSchema = Type.Object(
  {
    ticker: Type.Optional(
      Type.Object(
        {
          day: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent daily bar for this ticker.' },
          ),
          fmv: Type.Optional(
            Type.Number({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          lastTrade: Type.Object(
            {
              c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              }),
              i: Type.String({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
              p: Type.Number({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
              s: Type.Number({ description: 'The size (volume) of the trade.' }),
              t: Type.Integer({
                description:
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              }),
              x: Type.Integer({
                description:
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              }),
            },
            { description: 'The most recent trade for this ticker.' },
          ),
          min: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              n: Type.Integer({
                description: 'The number of transactions in the aggregate window.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              t: Type.Integer({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent minute bar for this ticker.' },
          ),
          prevDay: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            { description: "The previous day's bar for this ticker." },
          ),
          ticker: Type.String({
            description: 'The exchange symbol that this item is traded under.',
          }),
          todaysChange: Type.Number({
            description: 'The value of the change from the previous day.',
          }),
          todaysChangePerc: Type.Number({
            description: 'The percentage change since the previous day.',
          }),
          updated: Type.Integer({ description: 'The last updated timestamp.' }),
        },
        { description: 'Contains the requested snapshot data for the specified ticker.' },
      ),
    ),
  },
  { ref: 'CryptoSnapshotTicker' },
)

export type CryptoSnapshotTicker = Static<typeof CryptoSnapshotTickerSchema>

export const CryptoSnapshotTickerFullBookSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        askCount: Type.Number({ description: 'The combined total number of asks in the book.' }),
        asks: Type.Array(
          Type.Object({
            p: Type.Number({ description: 'The price of this book level.' }),
            x: Type.Object(
              {},
              {
                description:
                  'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
              },
            ),
          }),
        ),
        bidCount: Type.Number({ description: 'The combined total number of bids in the book.' }),
        bids: Type.Array(
          Type.Object({
            p: Type.Number({ description: 'The price of this book level.' }),
            x: Type.Object(
              {},
              {
                description:
                  'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
              },
            ),
          }),
        ),
        spread: Type.Number({
          description:
            'The difference between the best bid and the best ask price across exchanges.',
        }),
        ticker: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
        updated: Type.Integer({ description: 'The last updated timestamp.' }),
      }),
    ),
  },
  { ref: 'CryptoSnapshotTickerFullBook' },
)

export type CryptoSnapshotTickerFullBook = Static<typeof CryptoSnapshotTickerFullBookSchema>

export const CryptoSnapshotTickersSchema = Type.Object(
  {
    tickers: Type.Optional(
      Type.Array(
        Type.Object({
          day: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent daily bar for this ticker.' },
          ),
          fmv: Type.Optional(
            Type.Number({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          lastTrade: Type.Object(
            {
              c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              }),
              i: Type.String({
                description:
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              }),
              p: Type.Number({
                description:
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              }),
              s: Type.Number({ description: 'The size (volume) of the trade.' }),
              t: Type.Integer({
                description:
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              }),
              x: Type.Integer({
                description:
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              }),
            },
            { description: 'The most recent trade for this ticker.' },
          ),
          min: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              n: Type.Integer({
                description: 'The number of transactions in the aggregate window.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              t: Type.Integer({
                description:
                  'The Unix millisecond timestamp for the start of the aggregate window.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            { description: 'The most recent minute bar for this ticker.' },
          ),
          prevDay: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            { description: "The previous day's bar for this ticker." },
          ),
          ticker: Type.String({
            description: 'The exchange symbol that this item is traded under.',
          }),
          todaysChange: Type.Number({
            description: 'The value of the change from the previous day.',
          }),
          todaysChangePerc: Type.Number({
            description: 'The percentage change since the previous day.',
          }),
          updated: Type.Integer({ description: 'The last updated timestamp.' }),
        }),
        { description: 'An array of snapshot data for the specified tickers.' },
      ),
    ),
  },
  { ref: 'CryptoSnapshotTickers' },
)

export type CryptoSnapshotTickers = Static<typeof CryptoSnapshotTickersSchema>

export const CryptoTickSchema = Type.Object(
  {
    c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
      description:
        'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
    }),
    i: Type.String({
      description:
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
    }),
    p: Type.Number({
      description:
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
    }),
    s: Type.Number({ description: 'The size of a trade (also known as volume).\n' }),
    t: Type.Integer({
      description: 'The Unix millisecond timestamp for the start of the aggregate window.',
    }),
    x: Type.Integer({
      description:
        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
    }),
  },
  { ref: 'CryptoTick' },
)

export type CryptoTick = Static<typeof CryptoTickSchema>

export const CryptoTradeExchangeSchema = Type.Integer({
  ref: 'CryptoTradeExchange',
  description:
    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
})

export type CryptoTradeExchange = Static<typeof CryptoTradeExchangeSchema>

export const DateSchema = Type.Union(
  [Type.String({ format: 'date-time' }), Type.String({ format: 'date' })],
  { ref: 'Date' },
)

export type Date = Static<typeof DateSchema>

export const ExchangeSchema = Type.Array(
  Type.Object({
    code: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the exchange internal to Massive.  This is not an industry code or ISO standard.',
      }),
    ),
    id: Type.Optional(Type.Number({ description: 'The ID of the exchange.' })),
    market: Type.Optional(
      Type.String({ description: 'The market data type that this exchange contains.' }),
    ),
    mic: Type.Optional(
      Type.String({
        description:
          'The Market Identification Code or MIC as defined in ISO 10383 (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Market_Identifier_Code">https://en.wikipedia.org/wiki/Market_Identifier_Code</a>).',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the exchange.' })),
    tape: Type.Optional(Type.String({ description: 'The tape id of the exchange.' })),
    type: Type.Optional(
      Type.String({
        description:
          'The type of exchange.\n- TRF = Trade Reporting Facility\n- exchange = Reporting exchange on the tape\n',
      }),
    ),
  }),
  { ref: 'Exchange' },
)

export type Exchange = Static<typeof ExchangeSchema>

export const ExchangeIdSchema = Type.Integer({
  ref: 'ExchangeId',
  description:
    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export type ExchangeId = Static<typeof ExchangeIdSchema>

export const FinancialSchema = Type.Object(
  {
    cashChange: Type.Optional(Type.Integer({ examples: [7202000000] })),
    cashFlow: Type.Optional(Type.Integer({ examples: [28293000000] })),
    costOfRevenue: Type.Optional(Type.Integer({ examples: [54381000000] })),
    currentAssets: Type.Optional(Type.Integer({ examples: [143810000000] })),
    currentCash: Type.Optional(Type.Integer({ examples: [27491000000] })),
    currentDebt: Type.Optional(Type.Integer({ examples: [18478000000] })),
    grossProfit: Type.Optional(Type.Integer({ examples: [33912000000] })),
    netIncome: Type.Optional(Type.Integer({ examples: [20065000000] })),
    operatingExpense: Type.Optional(Type.Integer({ examples: [7638000000] })),
    operatingGainsLosses: Type.Optional(Type.Number()),
    operatingIncome: Type.Optional(Type.Integer({ examples: [26274000000] })),
    operatingRevenue: Type.Optional(Type.Integer({ examples: [88293000000] })),
    reportDate: Type.String({
      format: 'date-time',
      description: 'Report Date',
      examples: ['2017-12-31T00:00:00.000Z'],
    }),
    reportDateStr: Type.String({
      description: 'Report date as non date format',
      examples: ['2017-12-31'],
    }),
    researchAndDevelopment: Type.Optional(Type.Integer({ examples: [3407000000] })),
    shareholderEquity: Type.Optional(Type.Integer({ examples: [140199000000] })),
    symbol: Type.String({ description: 'Stock Symbol', examples: ['AAPL'] }),
    totalAssets: Type.Optional(Type.Integer({ examples: [406794000000] })),
    totalCash: Type.Optional(Type.Integer({ examples: [77153000000] })),
    totalDebt: Type.Optional(Type.Integer({ examples: [122400000000] })),
    totalLiabilities: Type.Optional(Type.Integer({ examples: [266595000000] })),
    totalRevenue: Type.Optional(Type.Integer({ examples: [88293000000] })),
  },
  { ref: 'Financial' },
)

export type Financial = Static<typeof FinancialSchema>

export const FinancialsSchema = Type.Object(
  {
    EBITDAMargin: Type.Optional(Type.Number()),
    accumulatedOtherComprehensiveIncome: Type.Optional(Type.Integer()),
    accumulatedRetainedEarningsDeficit: Type.Optional(Type.Integer()),
    assetTurnover: Type.Optional(Type.Integer()),
    assets: Type.Optional(Type.Integer()),
    assetsAverage: Type.Optional(Type.Integer()),
    assetsCurrent: Type.Optional(Type.Integer()),
    assetsNonCurrent: Type.Optional(Type.Integer()),
    averageEquity: Type.Optional(Type.Integer()),
    bookValuePerShare: Type.Optional(Type.Number()),
    calendarDate: Type.Optional(Type.String({ format: 'date-time', examples: ['2019-03-31'] })),
    capitalExpenditure: Type.Optional(Type.Integer()),
    cashAndEquivalents: Type.Optional(Type.Integer()),
    cashAndEquivalentsUSD: Type.Optional(Type.Integer()),
    consolidatedIncome: Type.Optional(Type.Integer()),
    costOfRevenue: Type.Optional(Type.Integer()),
    currentLiabilities: Type.Optional(Type.Integer()),
    currentRatio: Type.Optional(Type.Number()),
    debt: Type.Optional(Type.Integer()),
    debtCurrent: Type.Optional(Type.Integer()),
    debtNonCurrent: Type.Optional(Type.Integer()),
    debtToEquityRatio: Type.Optional(Type.Number()),
    debtUSD: Type.Optional(Type.Integer()),
    deferredRevenue: Type.Optional(Type.Integer()),
    deposits: Type.Optional(Type.Integer()),
    depreciationAmortizationAndAccretion: Type.Optional(Type.Integer()),
    dividendYield: Type.Optional(Type.Integer()),
    dividendsPerBasicCommonShare: Type.Optional(Type.Integer()),
    earningBeforeInterestTaxes: Type.Optional(Type.Integer()),
    earningBeforeInterestTaxesUSD: Type.Optional(Type.Integer()),
    earningsBeforeInterestTaxesDepreciationAmortization: Type.Optional(Type.Integer()),
    earningsBeforeInterestTaxesDepreciationAmortizationUSD: Type.Optional(Type.Integer()),
    earningsBeforeTax: Type.Optional(Type.Integer()),
    earningsPerBasicShare: Type.Optional(Type.Number()),
    earningsPerBasicShareUSD: Type.Optional(Type.Number()),
    earningsPerDilutedShare: Type.Optional(Type.Number()),
    effectOfExchangeRateChangesOnCash: Type.Optional(Type.Integer()),
    enterpriseValue: Type.Optional(Type.Integer()),
    enterpriseValueOverEBIT: Type.Optional(Type.Integer()),
    enterpriseValueOverEBITDA: Type.Optional(Type.Number()),
    foreignCurrencyUSDExchangeRate: Type.Optional(Type.Integer()),
    freeCashFlow: Type.Optional(Type.Integer()),
    freeCashFlowPerShare: Type.Optional(Type.Number()),
    goodwillAndIntangibleAssets: Type.Optional(Type.Integer()),
    grossMargin: Type.Optional(Type.Number()),
    grossProfit: Type.Optional(Type.Integer()),
    incomeTaxExpense: Type.Optional(Type.Integer()),
    interestExpense: Type.Optional(Type.Integer()),
    inventory: Type.Optional(Type.Integer()),
    investedCapital: Type.Optional(Type.Integer()),
    investedCapitalAverage: Type.Optional(Type.Integer()),
    investments: Type.Optional(Type.Integer()),
    investmentsCurrent: Type.Optional(Type.Integer()),
    investmentsNonCurrent: Type.Optional(Type.Integer()),
    issuanceDebtSecurities: Type.Optional(Type.Integer()),
    issuanceEquityShares: Type.Optional(Type.Integer()),
    liabilitiesNonCurrent: Type.Optional(Type.Integer()),
    marketCapitalization: Type.Optional(Type.Integer()),
    netCashFlow: Type.Optional(Type.Integer()),
    netCashFlowBusinessAcquisitionsDisposals: Type.Optional(Type.Integer()),
    netCashFlowFromFinancing: Type.Optional(Type.Integer()),
    netCashFlowFromInvesting: Type.Optional(Type.Integer()),
    netCashFlowFromOperations: Type.Optional(Type.Integer()),
    netCashFlowInvestmentAcquisitionsDisposals: Type.Optional(Type.Integer()),
    netIncome: Type.Optional(Type.Integer()),
    netIncomeCommonStock: Type.Optional(Type.Integer()),
    netIncomeCommonStockUSD: Type.Optional(Type.Integer()),
    netIncomeToNonControllingInterests: Type.Optional(Type.Integer()),
    netLossIncomeFromDiscontinuedOperations: Type.Optional(Type.Integer()),
    operatingExpenses: Type.Optional(Type.Integer()),
    operatingIncome: Type.Optional(Type.Integer()),
    paymentDividendsOtherCashDistributions: Type.Optional(Type.Integer()),
    payoutRatio: Type.Optional(Type.Integer()),
    period: Type.Optional(
      Type.Union(
        [
          Type.Literal('Q'),
          Type.Literal('T'),
          Type.Literal('QA'),
          Type.Literal('TA'),
          Type.Literal('Y'),
          Type.Literal('YA'),
        ],
        { description: 'Reporting period.', examples: ['Q'] },
      ),
    ),
    preferredDividendsIncomeStatementImpact: Type.Optional(Type.Integer()),
    priceEarnings: Type.Optional(Type.Number()),
    priceSales: Type.Optional(Type.Number()),
    priceToBookValue: Type.Optional(Type.Number()),
    priceToEarningsRatio: Type.Optional(Type.Number()),
    priceToSalesRatio: Type.Optional(Type.Number()),
    profitMargin: Type.Optional(Type.Number()),
    propertyPlantEquipmentNet: Type.Optional(Type.Integer()),
    reportPeriod: Type.Optional(Type.String({ format: 'date-time', examples: ['2019-03-31'] })),
    researchAndDevelopmentExpense: Type.Optional(Type.Integer()),
    returnOnAverageAssets: Type.Optional(Type.Integer()),
    returnOnAverageEquity: Type.Optional(Type.Integer()),
    returnOnInvestedCapital: Type.Optional(Type.Integer()),
    returnOnSales: Type.Optional(Type.Number()),
    revenues: Type.Optional(Type.Integer()),
    revenuesUSD: Type.Optional(Type.Integer()),
    salesPerShare: Type.Optional(Type.Number()),
    sellingGeneralAndAdministrativeExpense: Type.Optional(Type.Integer()),
    shareBasedCompensation: Type.Optional(Type.Integer()),
    shareFactor: Type.Optional(Type.Integer()),
    sharePriceAdjustedClose: Type.Optional(Type.Number()),
    shareholdersEquity: Type.Optional(Type.Integer()),
    shareholdersEquityUSD: Type.Optional(Type.Integer()),
    shares: Type.Optional(Type.Integer()),
    tangibleAssetValue: Type.Optional(Type.Integer()),
    tangibleAssetsBookValuePerShare: Type.Optional(Type.Number()),
    taxAssets: Type.Optional(Type.Integer()),
    taxLiabilities: Type.Optional(Type.Integer()),
    ticker: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
    totalLiabilities: Type.Optional(Type.Integer()),
    tradeAndNonTradePayables: Type.Optional(Type.Integer()),
    tradeAndNonTradeReceivables: Type.Optional(Type.Integer()),
    updated: Type.Optional(Type.String({ format: 'date-time', examples: ['1999-03-28'] })),
    weightedAverageShares: Type.Optional(Type.Integer()),
    weightedAverageSharesDiluted: Type.Optional(Type.Integer()),
    workingCapital: Type.Optional(Type.Integer()),
    exDate: Type.Unknown(),
    paymentDate: Type.Unknown(),
    ratio: Type.Unknown(),
    tofactor: Type.Unknown(),
    forfactor: Type.Unknown(),
  },
  { ref: 'Financials', description: 'Financials' },
)

export type Financials = Static<typeof FinancialsSchema>

export const FmvSchema = Type.Number({
  ref: 'Fmv',
  description:
    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
})

export type Fmv = Static<typeof FmvSchema>

export const ForexConversionSchema = Type.Object(
  {
    converted: Type.Number({ description: 'The result of the conversion.' }),
    from: Type.String({ description: 'The "from" currency symbol.' }),
    initialAmount: Type.Number({ description: 'The amount to convert.' }),
    last: Type.Optional(
      Type.Object({
        ask: Type.Number({ description: 'The ask price.' }),
        bid: Type.Number({ description: 'The bid price.' }),
        exchange: Type.Integer({
          description:
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        }),
        timestamp: Type.Integer({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
    ),
    to: Type.String({ description: 'The "to" currency symbol.' }),
  },
  { ref: 'ForexConversion' },
)

export type ForexConversion = Static<typeof ForexConversionSchema>

export const ForexExchangeIdSchema = Type.Integer({
  ref: 'ForexExchangeId',
  description:
    'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
})

export type ForexExchangeId = Static<typeof ForexExchangeIdSchema>

export const ForexGroupedResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the end of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'ForexGroupedResults' },
)

export type ForexGroupedResults = Static<typeof ForexGroupedResultsSchema>

export const ForexHistoricTradesSchema = Type.Object(
  {
    day: Type.String({
      format: 'date',
      description: 'The date that was evaluated from the request.',
    }),
    map: Type.Object({}, { description: 'A map for shortened result keys.' }),
    msLatency: Type.Integer({ description: 'The milliseconds of latency for the query results.' }),
    pair: Type.String({ description: 'The currency pair that was evaluated from the request.' }),
    ticks: Type.Array(
      Type.Object({
        a: Type.Number({ description: 'The ask price.' }),
        b: Type.Number({ description: 'The bid price.' }),
        t: Type.Integer({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
        x: Type.Integer({
          description:
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        }),
      }),
    ),
  },
  { ref: 'ForexHistoricTrades' },
)

export type ForexHistoricTrades = Static<typeof ForexHistoricTradesSchema>

export const ForexPairLastQuoteSchema = Type.Object(
  {
    last: Type.Optional(
      Type.Object({
        ask: Type.Number({ description: 'The ask price.' }),
        bid: Type.Number({ description: 'The bid price.' }),
        exchange: Type.Integer({
          description:
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        }),
        timestamp: Type.Integer({
          description: 'The Unix millisecond timestamp for the start of the aggregate window.',
        }),
      }),
    ),
    symbol: Type.String({ description: 'The symbol pair that was evaluated from the request.' }),
  },
  { ref: 'ForexPairLastQuote' },
)

export type ForexPairLastQuote = Static<typeof ForexPairLastQuoteSchema>

export const ForexPreviousCloseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'ForexPreviousClose' },
)

export type ForexPreviousClose = Static<typeof ForexPreviousCloseSchema>

export const ForexSnapshotLastQuoteSchema = Type.Object(
  {
    a: Type.Number({ description: 'The ask price.' }),
    b: Type.Number({ description: 'The bid price.' }),
    t: Type.Integer({ description: 'The millisecond accuracy timestamp of the quote.' }),
    x: Type.Integer({ description: 'The exchange ID on which this quote happened.' }),
  },
  { ref: 'ForexSnapshotLastQuote' },
)

export type ForexSnapshotLastQuote = Static<typeof ForexSnapshotLastQuoteSchema>

export const ForexSnapshotPrevDaySchema = Type.Object(
  {
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: Type.Number({ description: 'The volume weighted average price.' }),
  },
  { ref: 'ForexSnapshotPrevDay' },
)

export type ForexSnapshotPrevDay = Static<typeof ForexSnapshotPrevDaySchema>

export const ForexSnapshotTickerSchema = Type.Object(
  {
    ticker: Type.Optional(
      Type.Object(
        {
          day: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
            },
            {
              description:
                'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            },
          ),
          fmv: Type.Optional(
            Type.Number({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          lastQuote: Type.Object(
            {
              a: Type.Number({ description: 'The ask price.' }),
              b: Type.Number({ description: 'The bid price.' }),
              t: Type.Integer({ description: 'The millisecond accuracy timestamp of the quote.' }),
              x: Type.Integer({ description: 'The exchange ID on which this quote happened.' }),
            },
            { description: 'The most recent quote for this ticker.' },
          ),
          min: Type.Object(
            {
              c: Type.Optional(
                Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
              ),
              h: Type.Optional(
                Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              ),
              l: Type.Optional(
                Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
              ),
              n: Type.Optional(
                Type.Integer({
                  description: 'The number of transactions in the aggregate window.',
                }),
              ),
              o: Type.Optional(
                Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
              ),
              t: Type.Optional(
                Type.Integer({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              ),
              v: Type.Optional(
                Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              ),
            },
            { description: 'The most recent minute bar for this ticker.' },
          ),
          prevDay: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            {
              description:
                "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            },
          ),
          ticker: Type.String({
            description: 'The exchange symbol that this item is traded under.',
          }),
          todaysChange: Type.Number({
            description: 'The value of the change from the previous day.',
          }),
          todaysChangePerc: Type.Number({
            description: 'The percentage change since the previous day.',
          }),
          updated: Type.Integer({ description: 'The last updated timestamp.' }),
        },
        { description: 'Contains the requested snapshot data for the specified ticker.' },
      ),
    ),
  },
  { ref: 'ForexSnapshotTicker' },
)

export type ForexSnapshotTicker = Static<typeof ForexSnapshotTickerSchema>

export const ForexSnapshotTickersSchema = Type.Object(
  {
    tickers: Type.Optional(
      Type.Array(
        Type.Object({
          day: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
            },
            {
              description:
                'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            },
          ),
          fmv: Type.Optional(
            Type.Number({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          lastQuote: Type.Object(
            {
              a: Type.Number({ description: 'The ask price.' }),
              b: Type.Number({ description: 'The bid price.' }),
              t: Type.Integer({ description: 'The millisecond accuracy timestamp of the quote.' }),
              x: Type.Integer({ description: 'The exchange ID on which this quote happened.' }),
            },
            { description: 'The most recent quote for this ticker.' },
          ),
          min: Type.Object(
            {
              c: Type.Optional(
                Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
              ),
              h: Type.Optional(
                Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
              ),
              l: Type.Optional(
                Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
              ),
              n: Type.Optional(
                Type.Integer({
                  description: 'The number of transactions in the aggregate window.',
                }),
              ),
              o: Type.Optional(
                Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
              ),
              t: Type.Optional(
                Type.Integer({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
              ),
              v: Type.Optional(
                Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
              ),
            },
            { description: 'The most recent minute bar for this ticker.' },
          ),
          prevDay: Type.Object(
            {
              c: Type.Number({
                description: 'The close price for the symbol in the given time period.',
              }),
              h: Type.Number({
                description: 'The highest price for the symbol in the given time period.',
              }),
              l: Type.Number({
                description: 'The lowest price for the symbol in the given time period.',
              }),
              o: Type.Number({
                description: 'The open price for the symbol in the given time period.',
              }),
              v: Type.Number({
                description: 'The trading volume of the symbol in the given time period.',
              }),
              vw: Type.Number({ description: 'The volume weighted average price.' }),
            },
            {
              description:
                "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            },
          ),
          ticker: Type.String({
            description: 'The exchange symbol that this item is traded under.',
          }),
          todaysChange: Type.Number({
            description: 'The value of the change from the previous day.',
          }),
          todaysChangePerc: Type.Number({
            description: 'The percentage change since the previous day.',
          }),
          updated: Type.Integer({ description: 'The last updated timestamp.' }),
        }),
        { description: 'An array of snapshot data for the specified tickers.' },
      ),
    ),
  },
  { ref: 'ForexSnapshotTickers' },
)

export type ForexSnapshotTickers = Static<typeof ForexSnapshotTickersSchema>

export const ForexTickerResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'ForexTickerResults' },
)

export type ForexTickerResults = Static<typeof ForexTickerResultsSchema>

export const HighSchema = Type.Number({
  ref: 'High',
  description: 'The highest price for the symbol in the given time period.',
})

export type High = Static<typeof HighSchema>

export const HighIndicesSchema = Type.Number({
  ref: 'HighIndices',
  description: 'The highest value for the symbol in the given time period.',
})

export type HighIndices = Static<typeof HighIndicesSchema>

export const IndexAggsBaseSchema = Type.Object(
  {
    queryCount: Type.Integer({
      description: 'The number of aggregates (minute or day) used to generate the response.',
    }),
    request_id: Type.String({ description: 'A request id assigned by the server.' }),
    resultsCount: Type.Integer({ description: 'The total number of results for this request.' }),
    status: Type.String({ description: "The status of this request's response." }),
  },
  { ref: 'IndexAggsBase' },
)

export type IndexAggsBase = Static<typeof IndexAggsBaseSchema>

export const IndicatorsSchema = Type.Array(Type.Integer({ description: 'The indicator code.\n' }), {
  ref: 'Indicators',
  description:
    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
})

export type Indicators = Static<typeof IndicatorsSchema>

export const IndicesGroupedResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          c: Type.Number({
            description: 'The close value for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest value for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest value for the symbol in the given time period.',
          }),
          o: Type.Number({
            description: 'The open value for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'IndicesGroupedResults' },
)

export type IndicesGroupedResults = Static<typeof IndicesGroupedResultsSchema>

export const IndicesOpenCloseSchema = Type.Object(
  {
    afterHours: Type.Optional(
      Type.Number({ description: 'The close value of the ticker symbol in after hours trading.' }),
    ),
    close: Type.Number({ description: 'The close value for the symbol in the given time period.' }),
    from: Type.String({ format: 'date', description: 'The requested date.' }),
    high: Type.Number({
      description: 'The highest value for the symbol in the given time period.',
    }),
    low: Type.Number({ description: 'The lowest value for the symbol in the given time period.' }),
    open: Type.Number({ description: 'The open value for the symbol in the given time period.' }),
    preMarket: Type.Optional(
      Type.Number({ description: 'The open value of the ticker symbol in pre-market trading.' }),
    ),
    status: Type.String({ description: "The status of this request's response." }),
    symbol: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
  },
  { ref: 'IndicesOpenClose' },
)

export type IndicesOpenClose = Static<typeof IndicesOpenCloseSchema>

export const IndicesPreviousCloseResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          c: Type.Number({
            description: 'The close value for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest value for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest value for the symbol in the given time period.',
          }),
          o: Type.Number({
            description: 'The open value for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'IndicesPreviousCloseResults' },
)

export type IndicesPreviousCloseResults = Static<typeof IndicesPreviousCloseResultsSchema>

export const IndicesTickerResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          c: Type.Number({
            description: 'The close value for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest value for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest value for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open value for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'IndicesTickerResults' },
)

export type IndicesTickerResults = Static<typeof IndicesTickerResultsSchema>

export const LocalesSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          locale: Type.Optional(Type.String({ description: 'An abbreviated country name.' })),
          name: Type.Optional(Type.String({ description: 'The name of the country.' })),
        }),
      ),
    ),
  },
  { ref: 'Locales' },
)

export type Locales = Static<typeof LocalesSchema>

export const LowSchema = Type.Number({
  ref: 'Low',
  description: 'The lowest price for the symbol in the given time period.',
})

export type Low = Static<typeof LowSchema>

export const LowIndicesSchema = Type.Number({
  ref: 'LowIndices',
  description: 'The lowest value for the symbol in the given time period.',
})

export type LowIndices = Static<typeof LowIndicesSchema>

export const MapSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The descriptive name of this results key' }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('string'),
                Type.Literal('int'),
                Type.Literal('int64'),
                Type.Literal('float64'),
              ],
              { description: 'The data type of this results key' },
            ),
          ),
        },
        { description: 'A dynamic key from the results set' },
      ),
    ),
  },
  {
    ref: 'Map',
    description:
      'A mapping of the keys returned in the results to their descriptive name and data types.',
  },
)

export type Map = Static<typeof MapSchema>

export const MarketHolidaySchema = Type.Array(
  Type.Object({
    close: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The market close time on the holiday (if it's not closed).",
      }),
    ),
    date: Type.String({ format: 'date', description: 'The date of the holiday.' }),
    exchange: Type.String({ description: 'Which market the record is for.' }),
    name: Type.String({ description: 'The name of the holiday.' }),
    open: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The market open time on the holiday (if it's not closed).",
      }),
    ),
    status: Type.String({ description: 'The status of the market on the holiday.' }),
  }),
  {
    ref: 'MarketHoliday',
    description: 'An array of upcoming market holidays and their corresponding dates.',
  },
)

export type MarketHoliday = Static<typeof MarketHolidaySchema>

export const MarketStatusSchema = Type.Object(
  {
    afterHours: Type.Optional(
      Type.Boolean({ description: 'Whether or not the market is in post-market hours.' }),
    ),
    currencies: Type.Optional(
      Type.Object({
        crypto: Type.Optional(Type.String({ description: 'The status of the crypto market.' })),
        fx: Type.Optional(Type.String({ description: 'The status of the forex market.' })),
      }),
    ),
    earlyHours: Type.Optional(
      Type.Boolean({ description: 'Whether or not the market is in pre-market hours.' }),
    ),
    exchanges: Type.Optional(
      Type.Object({
        nasdaq: Type.Optional(Type.String({ description: 'The status of the Nasdaq market.' })),
        nyse: Type.Optional(Type.String({ description: 'The status of the NYSE market.' })),
        otc: Type.Optional(Type.String({ description: 'The status of the OTC market.' })),
      }),
    ),
    market: Type.Optional(Type.String({ description: 'The status of the market as a whole.' })),
    serverTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'The current time of the server.' }),
    ),
  },
  { ref: 'MarketStatus' },
)

export type MarketStatus = Static<typeof MarketStatusSchema>

export const MarketsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          desc: Type.Optional(Type.String({ description: 'A description of the market.' })),
          market: Type.Optional(Type.String({ description: 'The name of the market.' })),
        }),
        { description: 'A list of supported markets.' },
      ),
    ),
  },
  { ref: 'Markets' },
)

export type Markets = Static<typeof MarketsSchema>

export const MsLatencySchema = Type.Integer({
  ref: 'MsLatency',
  description: 'The milliseconds of latency for the query results.',
})

export type MsLatency = Static<typeof MsLatencySchema>

export const NewsSchema = Type.Array(
  Type.Object({
    image: Type.Optional(
      Type.String({ description: 'A URL of the image for the news article, if found.' }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String({ description: 'Common keywords of the news article.' }), {
        description: 'A list of common keywords related to the news article.',
      }),
    ),
    source: Type.Optional(Type.String({ description: 'The publication source of the article.' })),
    summary: Type.Optional(Type.String({ description: 'A summary of the news article.' })),
    symbols: Type.Optional(
      Type.Array(
        Type.String({ description: 'The exchange symbol that this item is traded under.' }),
        { description: 'A list of ticker symbols relating to the article.' },
      ),
    ),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'The timestamp of the news article.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the news article.' })),
    url: Type.Optional(
      Type.String({
        description: 'A direct link to the news article from its source publication.',
      }),
    ),
  }),
  { ref: 'News' },
)

export type News = Static<typeof NewsSchema>

export const NumberOfItemsSchema = Type.Integer({
  ref: 'NumberOfItems',
  description: 'The number of transactions in the aggregate window.',
})

export type NumberOfItems = Static<typeof NumberOfItemsSchema>

export const OTCSchema = Type.Boolean({
  ref: 'OTC',
  description:
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
})

export type OTC = Static<typeof OTCSchema>

export const OpenSchema = Type.Number({
  ref: 'Open',
  description: 'The open price for the symbol in the given time period.',
})

export type Open = Static<typeof OpenSchema>

export const OpenIndicesSchema = Type.Number({
  ref: 'OpenIndices',
  description: 'The open value for the symbol in the given time period.',
})

export type OpenIndices = Static<typeof OpenIndicesSchema>

export const PaginationHooksBaseSchema = Type.Object(
  {
    next_url: Type.Optional(
      Type.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
  },
  { ref: 'PaginationHooksBase' },
)

export type PaginationHooksBase = Static<typeof PaginationHooksBaseSchema>

export const PreviousCloseResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'PreviousCloseResults' },
)

export type PreviousCloseResults = Static<typeof PreviousCloseResultsSchema>

export const PriceSchema = Type.Number({
  ref: 'Price',
  description:
    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
})

export type Price = Static<typeof PriceSchema>

export const QueryCountSchema = Type.Integer({
  ref: 'QueryCount',
  description: 'The number of aggregates (minute or day) used to generate the response.',
})

export type QueryCount = Static<typeof QueryCountSchema>

export const RatingSectionSchema = Type.Object(
  {
    current: Type.Number({ description: 'Analyst Rating at current month', examples: [0] }),
    month1: Type.Number({ description: 'Analyst Ratings at 1 month in the future', examples: [1] }),
    month2: Type.Number({ description: 'Analyst Ratings at 2 month in the future', examples: [3] }),
    month3: Type.Number({ description: 'Analyst Ratings at 3 month in the future', examples: [4] }),
    month4: Type.Optional(
      Type.Number({ description: 'Analyst Ratings at 4 month in the future', examples: [3] }),
    ),
    month5: Type.Optional(
      Type.Number({ description: 'Analyst Ratings at 5 month in the future', examples: [2] }),
    ),
  },
  { ref: 'RatingSection' },
)

export type RatingSection = Static<typeof RatingSectionSchema>

export const RequestIDSchema = Type.String({
  ref: 'RequestID',
  description: 'A request id assigned by the server.',
})

export type RequestID = Static<typeof RequestIDSchema>

export const RequestIdBaseSchema = Type.Object(
  { request_id: Type.String({ description: 'A request id assigned by the server.' }) },
  { ref: 'RequestIdBase' },
)

export type RequestIdBase = Static<typeof RequestIdBaseSchema>

export const SequenceNumberSchema = Type.Integer({
  ref: 'SequenceNumber',
  description:
    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
})

export type SequenceNumber = Static<typeof SequenceNumberSchema>

export const SizeSchema = Type.Number({
  ref: 'Size',
  description: 'The size of a trade (also known as volume).\n',
})

export type Size = Static<typeof SizeSchema>

export const SnapshotMinOHLCVSchema = Type.Object(
  {
    c: Type.Optional(
      Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    ),
    h: Type.Optional(
      Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    ),
    l: Type.Optional(
      Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    ),
    n: Type.Optional(
      Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
    ),
    o: Type.Optional(
      Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    ),
    t: Type.Optional(
      Type.Integer({
        description: 'The Unix millisecond timestamp for the start of the aggregate window.',
      }),
    ),
    v: Type.Optional(
      Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    ),
  },
  { ref: 'SnapshotMinOHLCV' },
)

export type SnapshotMinOHLCV = Static<typeof SnapshotMinOHLCVSchema>

export const SnapshotOHLCVSchema = Type.Object(
  {
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
  },
  { ref: 'SnapshotOHLCV' },
)

export type SnapshotOHLCV = Static<typeof SnapshotOHLCVSchema>

export const SnapshotOHLCVVWSchema = Type.Object(
  {
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: Type.Number({ description: 'The volume weighted average price.' }),
  },
  { ref: 'SnapshotOHLCVVW' },
)

export type SnapshotOHLCVVW = Static<typeof SnapshotOHLCVVWSchema>

export const SnapshotOHLCVVWOtcSchema = Type.Object(
  {
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    dv: Type.Optional(
      Type.String({
        description: 'The volume including fractional shares, respresented as a string.',
      }),
    ),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    otc: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      }),
    ),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: Type.Number({ description: 'The volume weighted average price.' }),
  },
  { ref: 'SnapshotOHLCVVWOtc' },
)

export type SnapshotOHLCVVWOtc = Static<typeof SnapshotOHLCVVWOtcSchema>

export const StandardBaseSchema = Type.Intersect(
  [
    Type.Object({
      request_id: Type.String({ description: 'A request id assigned by the server.' }),
    }),
    Type.Object({
      count: Type.Optional(
        Type.Integer({ description: 'The total number of results for this request.' }),
      ),
      status: Type.String({ description: "The status of this request's response." }),
    }),
  ],
  { ref: 'StandardBase' },
)

export type StandardBase = Static<typeof StandardBaseSchema>

export const StatusSchema = Type.String({
  ref: 'Status',
  description: "The status of this request's response.",
})

export type Status = Static<typeof StatusSchema>

export const StatusBaseSchema = Type.Object(
  { status: Type.String({ description: "The status of this request's response." }) },
  { ref: 'StatusBase' },
)

export type StatusBase = Static<typeof StatusBaseSchema>

export const StatusCountBaseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'The total number of results for this request.' }),
    ),
    status: Type.String({ description: "The status of this request's response." }),
  },
  { ref: 'StatusCountBase' },
)

export type StatusCountBase = Static<typeof StatusCountBaseSchema>

export const StockSymbolSchema = Type.String({
  ref: 'StockSymbol',
  description: 'The exchange symbol that this item is traded under.',
})

export type StockSymbol = Static<typeof StockSymbolSchema>

export const StocksGroupedResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          otc: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            }),
          ),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the end of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'StocksGroupedResults' },
)

export type StocksGroupedResults = Static<typeof StocksGroupedResultsSchema>

export const StocksOpenCloseSchema = Type.Object(
  {
    afterHours: Type.Optional(
      Type.Number({ description: 'The close price of the ticker symbol in after hours trading.' }),
    ),
    close: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    from: Type.String({ format: 'date', description: 'The requested date.' }),
    high: Type.Number({
      description: 'The highest price for the symbol in the given time period.',
    }),
    low: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    open: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    otc: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      }),
    ),
    preMarket: Type.Optional(
      Type.Number({ description: 'The open price of the ticker symbol in pre-market trading.' }),
    ),
    status: Type.String({ description: "The status of this request's response." }),
    symbol: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
    volume: Type.Number({
      description: 'The trading volume of the symbol in the given time period.',
    }),
  },
  { ref: 'StocksOpenClose' },
)

export type StocksOpenClose = Static<typeof StocksOpenCloseSchema>

export const StocksSnapshotLastQuoteSchema = Type.Object(
  {
    P: Type.Number({ description: 'The ask price.' }),
    S: Type.Integer({ description: 'The ask size in lots.' }),
    p: Type.Number({ description: 'The bid price.' }),
    s: Type.Integer({ description: 'The bid size in lots.' }),
    t: Type.Integer({
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
  },
  { ref: 'StocksSnapshotLastQuote' },
)

export type StocksSnapshotLastQuote = Static<typeof StocksSnapshotLastQuoteSchema>

export const StocksSnapshotMinuteSchema = Type.Object(
  {
    av: Type.Integer({ description: 'The accumulated volume.' }),
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    dav: Type.String({
      description: 'The accumulated volume including fractional shares, respresented as a string.',
    }),
    dv: Type.Optional(
      Type.String({
        description: 'The volume including fractional shares, respresented as a string.',
      }),
    ),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    n: Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    t: Type.Integer({
      description: 'The Unix millisecond timestamp for the start of the aggregate window.',
    }),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: Type.Number({ description: 'The volume weighted average price.' }),
  },
  { ref: 'StocksSnapshotMinute' },
)

export type StocksSnapshotMinute = Static<typeof StocksSnapshotMinuteSchema>

export const StocksSnapshotMinuteOTCSchema = Type.Object(
  {
    av: Type.Integer({ description: 'The accumulated volume.' }),
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    dav: Type.String({
      description: 'The accumulated volume including fractional shares, respresented as a string.',
    }),
    dv: Type.Optional(
      Type.String({
        description: 'The volume including fractional shares, respresented as a string.',
      }),
    ),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    n: Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    otc: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      }),
    ),
    t: Type.Integer({
      description: 'The Unix millisecond timestamp for the start of the aggregate window.',
    }),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: Type.Number({ description: 'The volume weighted average price.' }),
  },
  { ref: 'StocksSnapshotMinuteOTC' },
)

export type StocksSnapshotMinuteOTC = Static<typeof StocksSnapshotMinuteOTCSchema>

export const StocksSnapshotPrevDaySchema = Type.Object(
  {
    c: Type.Number({ description: 'The close price for the symbol in the given time period.' }),
    h: Type.Number({ description: 'The highest price for the symbol in the given time period.' }),
    l: Type.Number({ description: 'The lowest price for the symbol in the given time period.' }),
    o: Type.Number({ description: 'The open price for the symbol in the given time period.' }),
    otc: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      }),
    ),
    v: Type.Number({ description: 'The trading volume of the symbol in the given time period.' }),
    vw: Type.Number({ description: 'The volume weighted average price.' }),
  },
  { ref: 'StocksSnapshotPrevDay' },
)

export type StocksSnapshotPrevDay = Static<typeof StocksSnapshotPrevDaySchema>

export const StocksSnapshotTickerSchema = Type.Object(
  {
    ticker: Type.Optional(
      Type.Object(
        {
          day: Type.Optional(
            Type.Object(
              {
                c: Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
                dv: Type.Optional(
                  Type.String({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  }),
                ),
                h: Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
                l: Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
                o: Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
                otc: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  }),
                ),
                v: Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: Type.Number({ description: 'The volume weighted average price.' }),
              },
              { description: 'The most recent daily bar for this ticker.' },
            ),
          ),
          fmv: Type.Optional(
            Type.Number({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          lastQuote: Type.Optional(
            Type.Object(
              {
                P: Type.Number({ description: 'The ask price.' }),
                S: Type.Integer({ description: 'The ask size in lots.' }),
                p: Type.Number({ description: 'The bid price.' }),
                s: Type.Integer({ description: 'The bid size in lots.' }),
                t: Type.Integer({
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
          lastTrade: Type.Optional(
            Type.Object(
              {
                c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
                ds: Type.String({
                  description:
                    'The size of the trade including fractional shares, respresented as a string.',
                }),
                i: Type.String({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
                p: Type.Number({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
                s: Type.Integer({ description: 'The size (volume) of the trade.' }),
                t: Type.Integer({
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                }),
                x: Type.Integer({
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
          min: Type.Optional(
            Type.Object(
              {
                av: Type.Integer({ description: 'The accumulated volume.' }),
                c: Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
                dav: Type.String({
                  description:
                    'The accumulated volume including fractional shares, respresented as a string.',
                }),
                dv: Type.Optional(
                  Type.String({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  }),
                ),
                h: Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
                l: Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
                n: Type.Integer({
                  description: 'The number of transactions in the aggregate window.',
                }),
                o: Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
                otc: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  }),
                ),
                t: Type.Integer({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
                v: Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: Type.Number({ description: 'The volume weighted average price.' }),
              },
              { description: 'The most recent minute bar for this ticker.' },
            ),
          ),
          prevDay: Type.Optional(
            Type.Object(
              {
                c: Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
                h: Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
                l: Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
                o: Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
                otc: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  }),
                ),
                v: Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: Type.Number({ description: 'The volume weighted average price.' }),
              },
              { description: "The previous day's bar for this ticker." },
            ),
          ),
          ticker: Type.Optional(
            Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          ),
          todaysChange: Type.Optional(
            Type.Number({ description: 'The value of the change from the previous day.' }),
          ),
          todaysChangePerc: Type.Optional(
            Type.Number({ description: 'The percentage change since the previous day.' }),
          ),
          updated: Type.Optional(Type.Integer({ description: 'The last updated timestamp.' })),
        },
        { description: 'Contains the requested snapshot data for the specified ticker.' },
      ),
    ),
  },
  { ref: 'StocksSnapshotTicker' },
)

export type StocksSnapshotTicker = Static<typeof StocksSnapshotTickerSchema>

export const StocksSnapshotTickersSchema = Type.Object(
  {
    tickers: Type.Optional(
      Type.Array(
        Type.Object({
          day: Type.Optional(
            Type.Object(
              {
                c: Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
                dv: Type.Optional(
                  Type.String({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  }),
                ),
                h: Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
                l: Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
                o: Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
                otc: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  }),
                ),
                v: Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: Type.Number({ description: 'The volume weighted average price.' }),
              },
              { description: 'The most recent daily bar for this ticker.' },
            ),
          ),
          fmv: Type.Optional(
            Type.Number({
              description:
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          lastQuote: Type.Optional(
            Type.Object(
              {
                P: Type.Number({ description: 'The ask price.' }),
                S: Type.Integer({ description: 'The ask size in lots.' }),
                p: Type.Number({ description: 'The bid price.' }),
                s: Type.Integer({ description: 'The bid size in lots.' }),
                t: Type.Integer({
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
          lastTrade: Type.Optional(
            Type.Object(
              {
                c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                }),
                ds: Type.String({
                  description:
                    'The size of the trade including fractional shares, respresented as a string.',
                }),
                i: Type.String({
                  description:
                    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                }),
                p: Type.Number({
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                }),
                s: Type.Integer({ description: 'The size (volume) of the trade.' }),
                t: Type.Integer({
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                }),
                x: Type.Integer({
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
          min: Type.Optional(
            Type.Object(
              {
                av: Type.Integer({ description: 'The accumulated volume.' }),
                c: Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
                dav: Type.String({
                  description:
                    'The accumulated volume including fractional shares, respresented as a string.',
                }),
                dv: Type.Optional(
                  Type.String({
                    description:
                      'The volume including fractional shares, respresented as a string.',
                  }),
                ),
                h: Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
                l: Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
                n: Type.Integer({
                  description: 'The number of transactions in the aggregate window.',
                }),
                o: Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
                otc: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  }),
                ),
                t: Type.Integer({
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
                v: Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: Type.Number({ description: 'The volume weighted average price.' }),
              },
              { description: 'The most recent minute bar for this ticker.' },
            ),
          ),
          prevDay: Type.Optional(
            Type.Object(
              {
                c: Type.Number({
                  description: 'The close price for the symbol in the given time period.',
                }),
                h: Type.Number({
                  description: 'The highest price for the symbol in the given time period.',
                }),
                l: Type.Number({
                  description: 'The lowest price for the symbol in the given time period.',
                }),
                o: Type.Number({
                  description: 'The open price for the symbol in the given time period.',
                }),
                otc: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                  }),
                ),
                v: Type.Number({
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: Type.Number({ description: 'The volume weighted average price.' }),
              },
              { description: "The previous day's bar for this ticker." },
            ),
          ),
          ticker: Type.Optional(
            Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          ),
          todaysChange: Type.Optional(
            Type.Number({ description: 'The value of the change from the previous day.' }),
          ),
          todaysChangePerc: Type.Optional(
            Type.Number({ description: 'The percentage change since the previous day.' }),
          ),
          updated: Type.Optional(Type.Integer({ description: 'The last updated timestamp.' })),
        }),
        { description: 'An array of snapshot data for the specified tickers.' },
      ),
    ),
  },
  { ref: 'StocksSnapshotTickers' },
)

export type StocksSnapshotTickers = Static<typeof StocksSnapshotTickersSchema>

export const StocksTickerResultsOTCSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          otc: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
            }),
          ),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'StocksTickerResultsOTC' },
)

export type StocksTickerResultsOTC = Static<typeof StocksTickerResultsOTCSchema>

export const StocksV2BaseSchema = Type.Object(
  {
    T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
    f: Type.Integer({
      description:
        'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    }),
    q: Type.Integer({
      description:
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
    }),
    t: Type.Integer({
      description:
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    }),
    y: Type.Integer({
      description:
        'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    }),
  },
  { ref: 'StocksV2Base' },
)

export type StocksV2Base = Static<typeof StocksV2BaseSchema>

export const StocksV2NBBOSchema = Type.Intersect(
  [
    Type.Object({
      T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
      f: Type.Integer({
        description:
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
      }),
      q: Type.Integer({
        description:
          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      }),
      t: Type.Integer({
        description:
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      }),
      y: Type.Integer({
        description:
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
      }),
    }),
    Type.Object({
      P: Type.Number({ description: 'The ask price.' }),
      S: Type.Integer({
        description:
          'The ask size. This represents the number of shares sellers are offering at the given ask price.',
      }),
      X: Type.Integer({
        description:
          'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
      c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
        description:
          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
      }),
      i: Type.Array(Type.Integer({ description: 'The indicator code.\n' }), {
        description:
          'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
      }),
      p: Type.Number({ description: 'The bid price.' }),
      s: Type.Integer({
        description:
          'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
      }),
      x: Type.Integer({
        description:
          'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
      z: Type.Integer({
        description:
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      }),
    }),
  ],
  { ref: 'StocksV2NBBO' },
)

export type StocksV2NBBO = Static<typeof StocksV2NBBOSchema>

export const StocksV2NBBOsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Intersect([
          Type.Object({
            T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
            f: Type.Integer({
              description:
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            }),
            q: Type.Integer({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            }),
            t: Type.Integer({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
            y: Type.Integer({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
          }),
          Type.Object({
            P: Type.Number({ description: 'The ask price.' }),
            S: Type.Integer({
              description:
                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            }),
            X: Type.Integer({
              description:
                'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
            c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            }),
            i: Type.Array(Type.Integer({ description: 'The indicator code.\n' }), {
              description:
                'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
            }),
            p: Type.Number({ description: 'The bid price.' }),
            s: Type.Integer({
              description:
                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            }),
            x: Type.Integer({
              description:
                'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
            z: Type.Integer({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
            }),
          }),
        ]),
      ),
    ),
  },
  { ref: 'StocksV2NBBOs' },
)

export type StocksV2NBBOs = Static<typeof StocksV2NBBOsSchema>

export const StocksV2TradeSchema = Type.Intersect(
  [
    Type.Object({
      T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
      f: Type.Integer({
        description:
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
      }),
      q: Type.Integer({
        description:
          'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      }),
      t: Type.Integer({
        description:
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      }),
      y: Type.Integer({
        description:
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
      }),
    }),
    Type.Object({
      c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
        description:
          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
      }),
      e: Type.Integer({ description: 'The trade correction indicator.\n' }),
      i: Type.String({
        description:
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      }),
      p: Type.Number({
        description:
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      }),
      r: Type.Integer({
        description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
      }),
      s: Type.Number({ description: 'The size of a trade (also known as volume).\n' }),
      x: Type.Integer({
        description:
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      }),
      z: Type.Integer({
        description:
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      }),
    }),
  ],
  { ref: 'StocksV2Trade' },
)

export type StocksV2Trade = Static<typeof StocksV2TradeSchema>

export const StocksV2TradesSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Intersect([
          Type.Object({
            T: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
            f: Type.Integer({
              description:
                'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
            }),
            q: Type.Integer({
              description:
                'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
            }),
            t: Type.Integer({
              description:
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
            }),
            y: Type.Integer({
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
            }),
          }),
          Type.Object({
            c: Type.Array(Type.Integer({ description: 'The condition code.' }), {
              description:
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            }),
            e: Type.Integer({ description: 'The trade correction indicator.\n' }),
            i: Type.String({
              description:
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            }),
            p: Type.Number({
              description:
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            }),
            r: Type.Integer({
              description: 'The ID for the Trade Reporting Facility where the trade took place.\n',
            }),
            s: Type.Number({ description: 'The size of a trade (also known as volume).\n' }),
            x: Type.Integer({
              description:
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            }),
            z: Type.Integer({
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
            }),
          }),
        ]),
      ),
    ),
  },
  { ref: 'StocksV2Trades' },
)

export type StocksV2Trades = Static<typeof StocksV2TradesSchema>

export const SymbolPairSchema = Type.String({
  ref: 'SymbolPair',
  description: 'The symbol pair that was evaluated from the request.',
})

export type SymbolPair = Static<typeof SymbolPairSchema>

export const TapeSchema = Type.Integer({
  ref: 'Tape',
  description:
    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
})

export type Tape = Static<typeof TapeSchema>

export const TickerBaseSchema = Type.Object(
  { ticker: Type.String({ description: 'The exchange symbol that this item is traded under.' }) },
  { ref: 'TickerBase' },
)

export type TickerBase = Static<typeof TickerBaseSchema>

export const TickerResultsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          c: Type.Number({
            description: 'The close price for the symbol in the given time period.',
          }),
          h: Type.Number({
            description: 'The highest price for the symbol in the given time period.',
          }),
          l: Type.Number({
            description: 'The lowest price for the symbol in the given time period.',
          }),
          n: Type.Optional(
            Type.Integer({ description: 'The number of transactions in the aggregate window.' }),
          ),
          o: Type.Number({
            description: 'The open price for the symbol in the given time period.',
          }),
          t: Type.Integer({
            description: 'The Unix millisecond timestamp for the start of the aggregate window.',
          }),
          v: Type.Number({
            description: 'The trading volume of the symbol in the given time period.',
          }),
          vw: Type.Optional(Type.Number({ description: 'The volume weighted average price.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
  },
  { ref: 'TickerResults' },
)

export type TickerResults = Static<typeof TickerResultsSchema>

export const TickerSymbolSchema = Type.String({
  ref: 'TickerSymbol',
  description: 'The exchange symbol that this item is traded under.',
})

export type TickerSymbol = Static<typeof TickerSymbolSchema>

export const TimestampSchema = Type.Integer({
  ref: 'Timestamp',
  description: 'The Unix millisecond timestamp for the start of the aggregate window.',
})

export type Timestamp = Static<typeof TimestampSchema>

export const TimestampExchangeSchema = Type.Integer({
  ref: 'TimestampExchange',
  description:
    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
})

export type TimestampExchange = Static<typeof TimestampExchangeSchema>

export const TimestampSIPSchema = Type.Integer({
  ref: 'TimestampSIP',
  description:
    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
})

export type TimestampSIP = Static<typeof TimestampSIPSchema>

export const TimestampTRFSchema = Type.Integer({
  ref: 'TimestampTRF',
  description:
    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
})

export type TimestampTRF = Static<typeof TimestampTRFSchema>

export const TodaysChangeSchema = Type.Number({
  ref: 'TodaysChange',
  description: 'The value of the change from the previous day.',
})

export type TodaysChange = Static<typeof TodaysChangeSchema>

export const TodaysChangePercSchema = Type.Number({
  ref: 'TodaysChangePerc',
  description: 'The percentage change since the previous day.',
})

export type TodaysChangePerc = Static<typeof TodaysChangePercSchema>

export const TradeDetailsMapItemSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the trade detail item' })),
    type: Type.Optional(Type.String({ description: 'Actual type of the trade detail item' })),
  },
  { ref: 'TradeDetailsMapItem' },
)

export type TradeDetailsMapItem = Static<typeof TradeDetailsMapItemSchema>

export const TradeExchangeSchema = Type.Integer({
  ref: 'TradeExchange',
  description: 'The exchange that this trade happened on.',
})

export type TradeExchange = Static<typeof TradeExchangeSchema>

export const TradeIdSchema = Type.String({
  ref: 'TradeId',
  description:
    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
})

export type TradeId = Static<typeof TradeIdSchema>

export const UpdatedSchema = Type.Integer({
  ref: 'Updated',
  description: 'The last updated timestamp.',
})

export type Updated = Static<typeof UpdatedSchema>

export const V1LastBaseSchema = Type.Object(
  {
    request_id: Type.String({ description: 'A request id assigned by the server.' }),
    status: Type.String({ description: "The status of this request's response." }),
    symbol: Type.String({ description: 'The exchange symbol that this item is traded under.' }),
  },
  { ref: 'V1LastBase' },
)

export type V1LastBase = Static<typeof V1LastBaseSchema>

export const V2AggsBaseSchema = Type.Object(
  {
    adjusted: Type.Boolean({
      description: 'Whether or not this response was adjusted for splits.',
    }),
    queryCount: Type.Integer({
      description: 'The number of aggregates (minute or day) used to generate the response.',
    }),
    request_id: Type.String({ description: 'A request id assigned by the server.' }),
    resultsCount: Type.Integer({ description: 'The total number of results for this request.' }),
    status: Type.String({ description: "The status of this request's response." }),
  },
  { ref: 'V2AggsBase' },
)

export type V2AggsBase = Static<typeof V2AggsBaseSchema>

export const V2LastBaseSchema = Type.Object(
  {
    request_id: Type.String({ description: 'A request id assigned by the server.' }),
    status: Type.String({ description: "The status of this request's response." }),
  },
  { ref: 'V2LastBase' },
)

export type V2LastBase = Static<typeof V2LastBaseSchema>

export const V2TicksBaseSchema = Type.Object(
  {
    db_latency: Type.Optional(
      Type.Integer({
        description: 'Latency in milliseconds for the query results from the database.',
      }),
    ),
    results_count: Type.Optional(
      Type.Integer({ description: 'The total number of results for this request.' }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Whether or not this query was executed successfully.' }),
    ),
    ticker: Type.Optional(
      Type.String({ description: 'The exchange symbol that this item is traded under.' }),
    ),
  },
  { ref: 'V2TicksBase' },
)

export type V2TicksBase = Static<typeof V2TicksBaseSchema>

export const VolumeSchema = Type.Number({
  ref: 'Volume',
  description: 'The trading volume of the symbol in the given time period.',
})

export type Volume = Static<typeof VolumeSchema>

export const VolumeWeightSchema = Type.Number({
  ref: 'VolumeWeight',
  description: 'The volume weighted average price.',
})

export type VolumeWeight = Static<typeof VolumeWeightSchema>

export const AggregateAdjustedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const AggregateDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AggregateLimitMax50000ParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const AggregateMultiplierParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const AggregateSortParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
)
export const AggregateTimeFromParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AggregateTimeToParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AggregateTimespanParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('second'),
      Type.Literal('minute'),
      Type.Literal('hour'),
      Type.Literal('day'),
      Type.Literal('week'),
      Type.Literal('month'),
      Type.Literal('quarter'),
      Type.Literal('year'),
    ]),
  ),
)
export const CryptoTickerPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CryptoTickersQueryParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ForexTickerPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ForexTickersQueryParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const GeneralTickerPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncludeOTCParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IndicesAggregateTimeFromParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndicesAggregateTimeToParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndicesTickerPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitMax10000ParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitMax50000ParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitNoMaxParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OptionsTickerPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ReverseOrderParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SnapshotDirectionParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('gainers'), Type.Literal('losers')])),
)
export const StocksTickerPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TickersQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))

export const ApiKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' }

export const ConflictResponse = { description: 'Parameter is invalid or incorrect.' }
export const DefaultErrorResponse = { description: 'Unexpected error' }
export const NotFoundResponse = { description: 'The specified resource was not found' }
export const UnauthorizedResponse = {
  description: 'Unauthorized - Check our API Key and account status',
}
