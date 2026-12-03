import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  RealTimeCurrencyConversionParams: t.Object({ from: t.String(), to: t.String() }),
  RealTimeCurrencyConversionQuery: t.Object({
    amount: t.Optional(t.Number({ default: 1 })),
    precision: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4], { default: 2 }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  RealTimeCurrencyConversionResponse200: t.Object({
    converted: t.Number({ format: 'double', description: 'The result of the conversion.' }),
    from: t.String({ description: 'The "from" currency symbol.' }),
    initialAmount: t.Number({ format: 'double', description: 'The amount to convert.' }),
    last: t.Optional(
      t.Object(
        {
          ask: t.Number({ format: 'double', description: 'The ask price.' }),
          bid: t.Number({ format: 'double', description: 'The bid price.' }),
          exchange: t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          timestamp: t.Integer({
            maximum: 9007199254740991,
            description: 'The Unix millisecond timestamp.',
          }),
        },
        { description: 'Contains the requested quote data for the specified forex currency pair.' },
      ),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.String({ description: "The status of this request's response." }),
    symbol: t.String({ description: 'The symbol pair that was evaluated from the request.' }),
    to: t.String({ description: 'The "to" currency symbol.' }),
  }),
  DeprecatedGetHistoricCryptoTradesParams: t.Object({
    from: t.String(),
    to: t.String(),
    date: t.Date(),
  }),
  DeprecatedGetHistoricCryptoTradesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeprecatedGetHistoricCryptoTradesResponse200: t.Intersect([
    t.String({ description: "The status of this request's response." }),
    t.Object({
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
    }),
  ]),
  DeprecatedGetHistoricForexQuotesParams: t.Object({
    from: t.String(),
    to: t.String(),
    date: t.Date(),
  }),
  DeprecatedGetHistoricForexQuotesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeprecatedGetHistoricForexQuotesResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({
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
    }),
  ]),
  CryptoEMAParams: t.Object({ indicesTicker: t.String() }),
  CryptoEMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  CryptoEMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the EMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  ForexEMAParams: t.Object({ indicesTicker: t.String() }),
  ForexEMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  ForexEMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the EMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  IndicesEMAParams: t.Object({ indicesTicker: t.String() }),
  IndicesEMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  IndicesEMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the EMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  OptionsEMAParams: t.Object({ indicesTicker: t.String() }),
  OptionsEMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  OptionsEMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the EMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  EMAParams: t.Object({ indicesTicker: t.String() }),
  EMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  EMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the EMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  CryptoMACDParams: t.Object({ indicesTicker: t.String() }),
  CryptoMACDQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    short_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 12 })),
    long_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 26 })),
    signal_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  CryptoMACDResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              histogram: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                }),
              ),
              signal: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                }),
              ),
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            {
              description:
                'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            },
          ),
        ),
      },
      { description: 'The results of the MACD indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  ForexMACDParams: t.Object({ indicesTicker: t.String() }),
  ForexMACDQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    short_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 12 })),
    long_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 26 })),
    signal_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  ForexMACDResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              histogram: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                }),
              ),
              signal: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                }),
              ),
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            {
              description:
                'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            },
          ),
        ),
      },
      { description: 'The results of the MACD indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  IndicesMACDParams: t.Object({ indicesTicker: t.String() }),
  IndicesMACDQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    short_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 12 })),
    long_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 26 })),
    signal_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  IndicesMACDResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              histogram: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                }),
              ),
              signal: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                }),
              ),
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            {
              description:
                'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            },
          ),
        ),
      },
      { description: 'The results of the MACD indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  OptionsMACDParams: t.Object({ indicesTicker: t.String() }),
  OptionsMACDQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    short_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 12 })),
    long_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 26 })),
    signal_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  OptionsMACDResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              histogram: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                }),
              ),
              signal: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                }),
              ),
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            {
              description:
                'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            },
          ),
        ),
      },
      { description: 'The results of the MACD indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  MACDParams: t.Object({ indicesTicker: t.String() }),
  MACDQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    short_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 12 })),
    long_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 26 })),
    signal_window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  MACDResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              histogram: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                }),
              ),
              signal: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                }),
              ),
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            {
              description:
                'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            },
          ),
        ),
      },
      { description: 'The results of the MACD indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  CryptoRSIParams: t.Object({ indicesTicker: t.String() }),
  CryptoRSIQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 14 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  CryptoRSIResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the RSI indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  ForexRSIParams: t.Object({ indicesTicker: t.String() }),
  ForexRSIQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 14 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  ForexRSIResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the RSI indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  IndicesRSIParams: t.Object({ indicesTicker: t.String() }),
  IndicesRSIQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 14 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  IndicesRSIResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the RSI indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  OptionsRSIParams: t.Object({ indicesTicker: t.String() }),
  OptionsRSIQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 14 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  OptionsRSIResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the RSI indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  RSIParams: t.Object({ indicesTicker: t.String() }),
  RSIQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 14 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  RSIResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the RSI indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  CryptoSMAParams: t.Object({ indicesTicker: t.String() }),
  CryptoSMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  CryptoSMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the SMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  ForexSMAParams: t.Object({ indicesTicker: t.String() }),
  ForexSMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  ForexSMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the SMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  IndicesSMAParams: t.Object({ indicesTicker: t.String() }),
  IndicesSMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  IndicesSMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the SMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  OptionsSMAParams: t.Object({ indicesTicker: t.String() }),
  OptionsSMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  OptionsSMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the SMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  SMAParams: t.Object({ indicesTicker: t.String() }),
  SMAQuery: t.Object({
    timestamp: t.Optional(t.String()),
    timespan: t.Optional(
      t.UnionEnum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
        default: 'day',
      }),
    ),
    adjusted: t.Optional(t.Boolean({ default: true })),
    window: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    series_type: t.Optional(t.UnionEnum(['open', 'high', 'low', 'close'], { default: 'close' })),
    expand_underlying: t.Optional(t.Boolean({ default: false })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 5000, default: 10 })),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
  }),
  SMAResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Object(
      {
        underlying: t.Optional(
          t.Object(
            {
              aggregates: t.Optional(
                t.Array(
                  t.Object({
                    c: t.Number({
                      format: 'float',
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    h: t.Number({
                      format: 'float',
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    l: t.Number({
                      format: 'float',
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    n: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The number of transactions in the aggregate window.',
                    }),
                    o: t.Number({
                      format: 'float',
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: t.Optional(
                      t.Boolean({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    t: t.Number({
                      format: 'float',
                      description: 'The Unix Msec timestamp for the start of the aggregate window.',
                    }),
                    v: t.Number({
                      format: 'float',
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                    vw: t.Number({
                      format: 'float',
                      description: 'The volume weighted average price.',
                    }),
                  }),
                  {
                    description:
                      'The array of aggregates used in the calculation of this indicator.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description:
                    'The URL which can be used to request the underlying aggregates used in this request.',
                }),
              ),
            },
            { description: 'The underlying aggregates used.' },
          ),
        ),
        values: t.Optional(
          t.Array(
            t.Object({
              timestamp: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                }),
              ),
              value: t.Optional(
                t.Number({
                  format: 'float',
                  description:
                    'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                }),
              ),
            }),
            { description: 'Timestamp or indicator value.' },
          ),
        ),
      },
      { description: 'The results of the SMA indicator calculation.' },
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  LastTradeCryptoParams: t.Object({ from: t.String(), to: t.String() }),
  LastTradeCryptoResponse200: t.Object({
    last: t.Optional(
      t.Object(
        {
          conditions: t.Optional(
            t.Array(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The condition code.',
              }),
              {
                description:
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              },
            ),
          ),
          exchange: t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
          }),
          price: t.Number({
            format: 'double',
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          }),
          size: t.Number({
            format: 'double',
            description: 'The size of a trade (also known as volume).',
          }),
          timestamp: t.Integer({
            maximum: 9007199254740991,
            description: 'The Unix millisecond timestamp.',
          }),
        },
        { description: 'Contains the requested trade data for the specified cryptocurrency pair.' },
      ),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.String({ description: "The status of this request's response." }),
    symbol: t.String({ description: 'The symbol pair that was evaluated from the request.' }),
  }),
  LastQuoteCurrenciesParams: t.Object({ from: t.String(), to: t.String() }),
  LastQuoteCurrenciesResponse200: t.Object({
    last: t.Optional(
      t.Object(
        {
          ask: t.Number({ format: 'double', description: 'The ask price.' }),
          bid: t.Number({ format: 'double', description: 'The bid price.' }),
          exchange: t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          timestamp: t.Integer({
            maximum: 9007199254740991,
            description: 'The Unix millisecond timestamp.',
          }),
        },
        { description: 'Contains the requested quote data for the specified forex currency pair.' },
      ),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.String({ description: "The status of this request's response." }),
    symbol: t.String({ description: 'The symbol pair that was evaluated from the request.' }),
  }),
  GetMarketStatusResponse200: t.Object({
    afterHours: t.Optional(
      t.Boolean({ description: 'Whether or not the market is in post-market hours.' }),
    ),
    currencies: t.Optional(
      t.Object(
        {
          crypto: t.Optional(t.String({ description: 'The status of the crypto market.' })),
          fx: t.Optional(t.String({ description: 'The status of the forex market.' })),
        },
        { description: 'Contains the status of various currency markets.' },
      ),
    ),
    earlyHours: t.Optional(
      t.Boolean({ description: 'Whether or not the market is in pre-market hours.' }),
    ),
    exchanges: t.Optional(
      t.Object(
        {
          nasdaq: t.Optional(t.String({ description: 'The status of the Nasdaq market.' })),
          nyse: t.Optional(t.String({ description: 'The status of the NYSE market.' })),
          otc: t.Optional(t.String({ description: 'The status of the OTC market.' })),
        },
        {
          description: 'Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).',
        },
      ),
    ),
    indicesGroups: t.Optional(
      t.Object(
        {
          cccy: t.Optional(
            t.String({
              description:
                'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
            }),
          ),
          cgi: t.Optional(
            t.String({ description: 'The status of Cboe Global Indices ("CGI") trading hours.' }),
          ),
          dow_jones: t.Optional(
            t.String({ description: 'The status of Dow Jones indices trading hours' }),
          ),
          ftse_russell: t.Optional(
            t.String({
              description:
                'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
            }),
          ),
          msci: t.Optional(
            t.String({
              description:
                'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
            }),
          ),
          mstar: t.Optional(
            t.String({ description: 'The status of Morningstar ("MSTAR") indices trading hours.' }),
          ),
          mstarc: t.Optional(
            t.String({
              description: 'The status of Morningstar Customer ("MSTARC") indices trading hours.',
            }),
          ),
          nasdaq: t.Optional(
            t.String({
              description:
                'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
            }),
          ),
          s_and_p: t.Optional(
            t.String({
              description: 'The status of Standard & Poor\'s ("S&P") indices trading hours.',
            }),
          ),
          societe_generale: t.Optional(
            t.String({ description: 'The status of Societe Generale indices trading hours.' }),
          ),
        },
        { description: 'Contains the status of various index groups (e.g., MSCI, FTSE Russell).' },
      ),
    ),
    market: t.Optional(t.String({ description: 'The status of the market as a whole.' })),
    overnight: t.Optional(
      t.Boolean({
        description: 'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
      }),
    ),
    serverTime: t.Optional(
      t.String({
        description: 'The current time of the server, returned as a date-time in RFC3339 format.',
      }),
    ),
  }),
  GetMarketHolidaysResponse200: t.Array(
    t.Object({
      close: t.Optional(
        t.String({ description: "The market close time on the holiday (if it's not closed)." }),
      ),
      date: t.Optional(t.String({ description: 'The date of the holiday.' })),
      exchange: t.Optional(t.String({ description: 'Which market the record is for.' })),
      name: t.Optional(t.String({ description: 'The name of the holiday.' })),
      open: t.Optional(
        t.String({ description: "The market open time on the holiday (if it's not closed)." }),
      ),
      status: t.Optional(t.String({ description: 'The status of the market on the holiday.' })),
    }),
  ),
  GetCryptoOpenCloseParams: t.Object({ from: t.String(), to: t.String(), date: t.Date() }),
  GetCryptoOpenCloseQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetCryptoOpenCloseResponse200: t.Object({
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
  }),
  GetIndicesOpenCloseParams: t.Object({ indicesTicker: t.String(), date: t.String() }),
  GetIndicesOpenCloseResponse200: t.Object({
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
  }),
  GetOptionsOpenCloseParams: t.Object({ indicesTicker: t.String(), date: t.Date() }),
  GetOptionsOpenCloseQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetOptionsOpenCloseResponse200: t.Object({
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
  }),
  GetStocksOpenCloseParams: t.Object({ indicesTicker: t.String(), date: t.Date() }),
  GetStocksOpenCloseQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetStocksOpenCloseResponse200: t.Object({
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
  }),
  get_v1_reference_iposQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    us_code: t.Optional(t.String()),
    'us_code.any_of': t.Optional(t.String()),
    'us_code.gt': t.Optional(t.String()),
    'us_code.gte': t.Optional(t.String()),
    'us_code.lt': t.Optional(t.String()),
    'us_code.lte': t.Optional(t.String()),
    isin: t.Optional(t.String()),
    'isin.any_of': t.Optional(t.String()),
    'isin.gt': t.Optional(t.String()),
    'isin.gte': t.Optional(t.String()),
    'isin.lt': t.Optional(t.String()),
    'isin.lte': t.Optional(t.String()),
    listing_date: t.Optional(t.String()),
    'listing_date.gt': t.Optional(t.String()),
    'listing_date.gte': t.Optional(t.String()),
    'listing_date.lt': t.Optional(t.String()),
    'listing_date.lte': t.Optional(t.String()),
    ipo_status: t.Optional(
      t.UnionEnum(
        ['direct_listing_process', 'history', 'new', 'pending', 'postponed', 'rumor', 'withdrawn'],
        { default: undefined },
      ),
    ),
    'ipo_status.any_of': t.Optional(
      t.UnionEnum(
        ['direct_listing_process', 'history', 'new', 'pending', 'postponed', 'rumor', 'withdrawn'],
        { default: undefined },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 10 })),
    sort: t.Optional(t.String({ default: 'listing_date.desc' })),
  }),
  get_v1_reference_iposResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        announced_date: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The date when the IPO event was announced.',
          }),
        ),
        currency_code: t.Optional(
          t.String({ description: 'Underlying currency of the security.' }),
        ),
        final_issue_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The price set by the company and its underwriters before the IPO goes live.',
          }),
        ),
        highest_offer_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The highest price within the IPO price range that the company might use to price the shares.',
          }),
        ),
        ipo_status: t.Optional(t.String({ description: 'The status of the IPO.' })),
        isin: t.Optional(
          t.String({
            description:
              'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
          }),
        ),
        issuer_name: t.Optional(t.String({ description: 'Name of issuer.' })),
        last_updated: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The date when the IPO event was last modified.',
          }),
        ),
        listing_date: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'First trading date for the newly listed entity.',
          }),
        ),
        lot_size: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The minimum number of shares that an investor may apply for during an IPO.',
          }),
        ),
        lowest_offer_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
          }),
        ),
        max_shares_offered: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The upper limit of the shares that the company is offering to investors.',
          }),
        ),
        min_shares_offered: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The lower limit of shares that the company is willing to sell in the IPO.',
          }),
        ),
        primary_exchange: t.Optional(
          t.String({
            description:
              'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
          }),
        ),
        security_description: t.Optional(
          t.String({ description: 'A brief description of the security. e.g. Class A Shares' }),
        ),
        security_type: t.Optional(
          t.String({
            description:
              'The classification of the stock. For example, CS stands for Common Stock.',
          }),
        ),
        shares_outstanding: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The total number of shares that the company has issued and are held by investors.',
          }),
        ),
        ticker: t.Optional(t.String({ description: 'The ticker symbol of the IPO event.' })),
        total_offer_size: t.Optional(
          t.Number({
            format: 'double',
            description: 'The total amount raised by the company for IPO.',
          }),
        ),
        us_code: t.Optional(
          t.String({
            description:
              'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_v1_reference_iposResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  ListFilingsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['10-K', '10-Q'], { description: 'Filing Type', default: undefined }),
    ),
    filing_date: t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The date when the filing was filed in YYYYMMDD format.',
      }),
    ),
    period_of_report_date: t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The period of report for the filing in YYYYMMDD format.',
      }),
    ),
    has_xbrl: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    'entities.company_data.name': t.Optional(t.String({ example: 'Facebook Inc' })),
    'entities.company_data.cik': t.Optional(
      t.String({ description: 'Central Index Key (CIK) Number' }),
    ),
    'entities.company_data.ticker': t.Optional(t.String({ description: 'Ticker' })),
    'entities.company_data.sic': t.Optional(
      t.String({ description: 'Standard Industrial Classification (SIC)' }),
    ),
    'filing_date.gte': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The date when the filing was filed in YYYYMMDD format.',
      }),
    ),
    'filing_date.gt': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The date when the filing was filed in YYYYMMDD format.',
      }),
    ),
    'filing_date.lte': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The date when the filing was filed in YYYYMMDD format.',
      }),
    ),
    'filing_date.lt': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The date when the filing was filed in YYYYMMDD format.',
      }),
    ),
    'period_of_report_date.gte': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The period of report for the filing in YYYYMMDD format.',
      }),
    ),
    'period_of_report_date.gt': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The period of report for the filing in YYYYMMDD format.',
      }),
    ),
    'period_of_report_date.lte': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The period of report for the filing in YYYYMMDD format.',
      }),
    ),
    'period_of_report_date.lt': t.Optional(
      t.String({
        pattern: '^[0-9]{8}$',
        example: '20210101',
        description: 'The period of report for the filing in YYYYMMDD format.',
      }),
    ),
    'entities.company_data.name.search': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(['filing_date', 'period_of_report_date'], {
        example: 'filing_date',
        default: 'filing_date',
      }),
    ),
  }),
  ListFilingsResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next_url: t.Optional(t.String()),
    request_id: t.String(),
    results: t.Array(
      t.Object({
        acceptance_datetime: t.Optional(
          t.String({
            description:
              'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
          }),
        ),
        accession_number: t.String({ description: 'Filing Accession Number' }),
        entities: t.Array(
          t.Object(
            {
              company_data: t.Optional(
                t.Object({
                  cik: t.String({ description: 'Central Index Key (CIK) Number' }),
                  name: t.String({ example: 'Facebook Inc' }),
                  sic: t.String({ description: 'Standard Industrial Classification (SIC)' }),
                  ticker: t.Optional(t.String({ description: 'Ticker' })),
                }),
              ),
              relation: t.Literal('filer', {
                description: 'Relationship of this entity to the filing.',
              }),
            },
            { description: 'A filing entity (e.g. the document filer).' },
          ),
          { description: 'Entities related to the filing (e.g. the document filers).' },
        ),
        files_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of files associated with the filing.',
        }),
        filing_date: t.String({
          pattern: '^[0-9]{8}$',
          example: '20210101',
          description: 'The date when the filing was filed in YYYYMMDD format.',
        }),
        id: t.String({ description: 'Unique identifier for the filing.' }),
        period_of_report_date: t.String({
          pattern: '^[0-9]{8}$',
          example: '20210101',
          description: 'The period of report for the filing in YYYYMMDD format.',
        }),
        source_url: t.String({
          format: 'uri',
          example:
            'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
          description:
            'The source URL is a link back to the upstream source for this filing\ndocument.',
        }),
        type: t.UnionEnum(['10-K', '10-Q'], { description: 'Filing Type', default: undefined }),
      }),
    ),
    status: t.String(),
  }),
  GetFilingParams: t.Object({
    filing_id: t.Optional(t.String({ description: 'Unique identifier for the filing.' })),
  }),
  GetFilingResponse200: t.Object({
    results: t.Optional(
      t.Object({
        acceptance_datetime: t.Optional(
          t.String({
            description:
              'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
          }),
        ),
        accession_number: t.String({ description: 'Filing Accession Number' }),
        entities: t.Array(
          t.Object(
            {
              company_data: t.Optional(
                t.Object({
                  cik: t.String({ description: 'Central Index Key (CIK) Number' }),
                  name: t.String({ example: 'Facebook Inc' }),
                  sic: t.String({ description: 'Standard Industrial Classification (SIC)' }),
                  ticker: t.Optional(t.String({ description: 'Ticker' })),
                }),
              ),
              relation: t.Literal('filer', {
                description: 'Relationship of this entity to the filing.',
              }),
            },
            { description: 'A filing entity (e.g. the document filer).' },
          ),
          { description: 'Entities related to the filing (e.g. the document filers).' },
        ),
        files_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of files associated with the filing.',
        }),
        filing_date: t.String({
          pattern: '^[0-9]{8}$',
          example: '20210101',
          description: 'The date when the filing was filed in YYYYMMDD format.',
        }),
        id: t.String({ description: 'Unique identifier for the filing.' }),
        period_of_report_date: t.String({
          pattern: '^[0-9]{8}$',
          example: '20210101',
          description: 'The period of report for the filing in YYYYMMDD format.',
        }),
        source_url: t.String({
          format: 'uri',
          example:
            'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
          description:
            'The source URL is a link back to the upstream source for this filing\ndocument.',
        }),
        type: t.UnionEnum(['10-K', '10-Q'], { description: 'Filing Type', default: undefined }),
      }),
    ),
  }),
  ListFilingFilesParams: t.Object({
    filing_id: t.Optional(t.String({ description: 'Unique identifier for the filing.' })),
  }),
  ListFilingFilesQuery: t.Object({
    sequence: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'File Sequence Number',
      }),
    ),
    filename: t.Optional(t.String({ description: 'The name for the file.' })),
    'sequence.gte': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'File Sequence Number',
      }),
    ),
    'sequence.gt': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'File Sequence Number',
      }),
    ),
    'sequence.lte': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'File Sequence Number',
      }),
    ),
    'sequence.lt': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'File Sequence Number',
      }),
    ),
    'filename.gte': t.Optional(t.String({ description: 'The name for the file.' })),
    'filename.gt': t.Optional(t.String({ description: 'The name for the file.' })),
    'filename.lte': t.Optional(t.String({ description: 'The name for the file.' })),
    'filename.lt': t.Optional(t.String({ description: 'The name for the file.' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(['sequence', 'filename'], { example: 'sequence', default: 'sequence' }),
    ),
  }),
  ListFilingFilesResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next_url: t.Optional(t.String()),
    request_id: t.String(),
    results: t.Array(
      t.Object(
        {
          description: t.String({ description: 'A description for the contents of the file.' }),
          filename: t.Optional(t.String({ description: 'The name for the file.' })),
          id: t.String({
            example: '1',
            description: 'An identifier unique to the filing for this data entry.',
          }),
          sequence: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'File Sequence Number',
          }),
          size_bytes: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The size of the file in bytes.',
          }),
          source_url: t.String({
            format: 'uri',
            description: 'The source URL is a link back to the upstream source for this file.',
          }),
          type: t.String({ description: 'The type of document contained in the file.' }),
        },
        {
          description:
            'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
        },
      ),
    ),
    status: t.String(),
  }),
  GetFilingFileParams: t.Object({
    filing_id: t.Optional(t.String({ description: 'Unique identifier for the filing.' })),
    file_id: t.Optional(
      t.String({
        example: '1',
        description: 'An identifier unique to the filing for this data entry.',
      }),
    ),
  }),
  GetFilingFileResponse200: t.Object(
    {
      description: t.String({ description: 'A description for the contents of the file.' }),
      filename: t.Optional(t.String({ description: 'The name for the file.' })),
      id: t.String({
        example: '1',
        description: 'An identifier unique to the filing for this data entry.',
      }),
      sequence: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'File Sequence Number',
      }),
      size_bytes: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The size of the file in bytes.',
      }),
      source_url: t.String({
        format: 'uri',
        description: 'The source URL is a link back to the upstream source for this file.',
      }),
      type: t.String({ description: 'The type of document contained in the file.' }),
    },
    {
      description:
        'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
    },
  ),
  GetRelatedCompaniesParams: t.Object({ ticker: t.String() }),
  GetRelatedCompaniesResponse200: t.Object({
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object(
          { ticker: t.String({ description: 'A ticker related to the requested ticker.' }) },
          { description: 'The tickers related to the requested ticker.' },
        ),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
    ticker: t.Optional(t.String({ description: 'The ticker being queried.' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
