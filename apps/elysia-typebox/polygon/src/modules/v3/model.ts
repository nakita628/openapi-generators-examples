import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  QuotesFxParams: t.Object({ optionsTicker: t.String() }),
  QuotesFxQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, example: 10, default: 1000 })),
    sort: t.Optional(t.Literal('timestamp', { example: 'timestamp', default: 'timestamp' })),
  }),
  QuotesFxResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
          ask_exchange: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The ask exchange ID' }),
          ),
          ask_price: t.Optional(t.Number({ format: 'double', description: 'The ask price.' })),
          bid_exchange: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The bid exchange ID' }),
          ),
          bid_price: t.Optional(t.Number({ format: 'double', description: 'The bid price.' })),
          participant_timestamp: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
          }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  QuotesOptionsParams: t.Object({ optionsTicker: t.String() }),
  QuotesOptionsQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, example: 10, default: 1000 })),
    sort: t.Optional(t.Literal('timestamp', { example: 'timestamp', default: 'timestamp' })),
  }),
  QuotesOptionsResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
          ask_exchange: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The ask exchange ID' }),
          ),
          ask_price: t.Optional(t.Number({ format: 'double', description: 'The ask price.' })),
          ask_size: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
            }),
          ),
          bid_exchange: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The bid exchange ID' }),
          ),
          bid_price: t.Optional(t.Number({ format: 'double', description: 'The bid price.' })),
          bid_size: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
            }),
          ),
          sequence_number: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
          }),
          sip_timestamp: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
          }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  QuotesParams: t.Object({ optionsTicker: t.String() }),
  QuotesQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, example: 10, default: 1000 })),
    sort: t.Optional(t.Literal('timestamp', { example: 'timestamp', default: 'timestamp' })),
  }),
  QuotesResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
          ask_exchange: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The ask exchange ID' }),
          ),
          ask_price: t.Optional(t.Number({ format: 'double', description: 'The ask price.' })),
          ask_size: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            }),
          ),
          bid_exchange: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The bid exchange ID' }),
          ),
          bid_price: t.Optional(t.Number({ format: 'double', description: 'The bid price.' })),
          bid_size: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            }),
          ),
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
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              },
            ),
          ),
          indicators: t.Optional(
            t.Array(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The indicator code.',
              }),
              {
                description:
                  'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
              },
            ),
          ),
          participant_timestamp: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          }),
          sequence_number: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
          }),
          sip_timestamp: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
          }),
          tape: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            }),
          ),
          trf_timestamp: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
            }),
          ),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  ListConditionsQuery: t.Object({
    asset_class: t.Optional(
      t.UnionEnum(['stocks', 'options', 'crypto', 'fx'], {
        example: 'stocks',
        description: 'An identifier for a group of similar financial instruments.',
        default: undefined,
      }),
    ),
    data_type: t.Optional(
      t.UnionEnum(['trade', 'bbo', 'nbbo'], {
        description: 'The type of financial data represented by a data model.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'An identifier used by Massive for this condition. Unique per data type.',
      }),
    ),
    sip: t.Optional(
      t.UnionEnum(['CTA', 'UTP', 'OPRA'], { description: 'One of the SIPs.', default: undefined }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(['asset_class', 'id', 'type', 'name', 'data_types', 'legacy'], {
        example: 'asset_class',
        default: 'asset_class',
      }),
    ),
  }),
  ListConditionsResponse200: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of results for this request.',
      }),
      next_url: t.Optional(
        t.String({
          description: 'If present, this value can be used to fetch the next page of data.',
        }),
      ),
      request_id: t.String({
        example: '31d59dda-80e5-4721-8496-d0d32a654afe',
        description: 'A request ID assigned by the server.',
      }),
      results: t.Array(
        t.Object(
          {
            abbreviation: t.Optional(
              t.String({ description: 'A commonly-used abbreviation for this condition.' }),
            ),
            asset_class: t.UnionEnum(['stocks', 'options', 'crypto', 'fx'], {
              example: 'stocks',
              description: 'An identifier for a group of similar financial instruments.',
              default: undefined,
            }),
            data_types: t.Array(
              t.UnionEnum(['trade', 'bbo', 'nbbo'], {
                description: 'The type of financial data represented by a data model.',
                default: undefined,
              }),
              { description: 'Data types that this condition applies to.' },
            ),
            description: t.Optional(
              t.String({ description: 'A short description of the semantics of this condition.' }),
            ),
            exchange: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
              }),
            ),
            id: t.Integer({
              maximum: 9007199254740991,
              description:
                'An identifier used by Massive for this condition. Unique per data type.',
            }),
            legacy: t.Optional(
              t.Boolean({
                description:
                  "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
              }),
            ),
            name: t.String({ example: 'Acquisition', description: 'The name of this condition.' }),
            sip_mapping: t.Object(
              {
                CTA: t.Optional(
                  t.String({
                    description: 'Condition code from the Consolidated Tape Association (CTA).',
                  }),
                ),
                OPRA: t.Optional(
                  t.String({
                    description:
                      'Condition code from the Options Price Reporting Authority (OPRA).',
                  }),
                ),
                UTP: t.Optional(t.String({ description: 'Condition code from UTP Plan (UTP).' })),
              },
              {
                description:
                  'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
              },
            ),
            type: t.UnionEnum(
              [
                'sale_condition',
                'quote_condition',
                'sip_generated_flag',
                'financial_status_indicator',
                'short_sale_restriction_indicator',
                'settlement_condition',
                'market_condition',
                'trade_thru_exempt',
              ],
              {
                description: 'An identifier for a collection of related conditions.',
                default: undefined,
              },
            ),
            update_rules: t.Optional(
              t.Object(
                {
                  consolidated: t.Object(
                    {
                      updates_high_low: t.Boolean({
                        description:
                          'Whether or not trades with this condition update the high/low.',
                      }),
                      updates_open_close: t.Boolean({
                        description:
                          'Whether or not trades with this condition update the open/close.',
                      }),
                      updates_volume: t.Boolean({
                        description: 'Whether or not trades with this condition update the volume.',
                      }),
                    },
                    {
                      description:
                        'Describes aggregation rules on a consolidated (all exchanges) basis.',
                    },
                  ),
                  market_center: t.Object(
                    {
                      updates_high_low: t.Boolean({
                        description:
                          'Whether or not trades with this condition update the high/low.',
                      }),
                      updates_open_close: t.Boolean({
                        description:
                          'Whether or not trades with this condition update the open/close.',
                      }),
                      updates_volume: t.Boolean({
                        description: 'Whether or not trades with this condition update the volume.',
                      }),
                    },
                    { description: 'Describes aggregation rules on a per-market-center basis.' },
                  ),
                },
                { description: 'A list of aggregation rules.' },
              ),
            ),
          },
          {
            description:
              'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
          },
        ),
        { description: 'An array of conditions that match your query.' },
      ),
      status: t.String({ example: 'OK', description: "The status of this request's response." }),
    },
    {
      example: {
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
    },
  ),
  ListConditionsResponse400: t.Object({
    count: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The total number of results for this request.',
    }),
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    results: t.Array(
      t.Object(
        {
          abbreviation: t.Optional(
            t.String({ description: 'A commonly-used abbreviation for this condition.' }),
          ),
          asset_class: t.UnionEnum(['stocks', 'options', 'crypto', 'fx'], {
            example: 'stocks',
            description: 'An identifier for a group of similar financial instruments.',
            default: undefined,
          }),
          data_types: t.Array(
            t.UnionEnum(['trade', 'bbo', 'nbbo'], {
              description: 'The type of financial data represented by a data model.',
              default: undefined,
            }),
            { description: 'Data types that this condition applies to.' },
          ),
          description: t.Optional(
            t.String({ description: 'A short description of the semantics of this condition.' }),
          ),
          exchange: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
            }),
          ),
          id: t.Integer({
            maximum: 9007199254740991,
            description: 'An identifier used by Massive for this condition. Unique per data type.',
          }),
          legacy: t.Optional(
            t.Boolean({
              description:
                "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
            }),
          ),
          name: t.String({ example: 'Acquisition', description: 'The name of this condition.' }),
          sip_mapping: t.Object(
            {
              CTA: t.Optional(
                t.String({
                  description: 'Condition code from the Consolidated Tape Association (CTA).',
                }),
              ),
              OPRA: t.Optional(
                t.String({
                  description: 'Condition code from the Options Price Reporting Authority (OPRA).',
                }),
              ),
              UTP: t.Optional(t.String({ description: 'Condition code from UTP Plan (UTP).' })),
            },
            {
              description:
                'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
            },
          ),
          type: t.UnionEnum(
            [
              'sale_condition',
              'quote_condition',
              'sip_generated_flag',
              'financial_status_indicator',
              'short_sale_restriction_indicator',
              'settlement_condition',
              'market_condition',
              'trade_thru_exempt',
            ],
            {
              description: 'An identifier for a collection of related conditions.',
              default: undefined,
            },
          ),
          update_rules: t.Optional(
            t.Object(
              {
                consolidated: t.Object(
                  {
                    updates_high_low: t.Boolean({
                      description: 'Whether or not trades with this condition update the high/low.',
                    }),
                    updates_open_close: t.Boolean({
                      description:
                        'Whether or not trades with this condition update the open/close.',
                    }),
                    updates_volume: t.Boolean({
                      description: 'Whether or not trades with this condition update the volume.',
                    }),
                  },
                  {
                    description:
                      'Describes aggregation rules on a consolidated (all exchanges) basis.',
                  },
                ),
                market_center: t.Object(
                  {
                    updates_high_low: t.Boolean({
                      description: 'Whether or not trades with this condition update the high/low.',
                    }),
                    updates_open_close: t.Boolean({
                      description:
                        'Whether or not trades with this condition update the open/close.',
                    }),
                    updates_volume: t.Boolean({
                      description: 'Whether or not trades with this condition update the volume.',
                    }),
                  },
                  { description: 'Describes aggregation rules on a per-market-center basis.' },
                ),
              },
              { description: 'A list of aggregation rules.' },
            ),
          ),
        },
        {
          description:
            'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
        },
      ),
      { description: 'An array of conditions that match your query.' },
    ),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  ListConditionsResponsedefault: t.Object({
    count: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The total number of results for this request.',
    }),
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    results: t.Array(
      t.Object(
        {
          abbreviation: t.Optional(
            t.String({ description: 'A commonly-used abbreviation for this condition.' }),
          ),
          asset_class: t.UnionEnum(['stocks', 'options', 'crypto', 'fx'], {
            example: 'stocks',
            description: 'An identifier for a group of similar financial instruments.',
            default: undefined,
          }),
          data_types: t.Array(
            t.UnionEnum(['trade', 'bbo', 'nbbo'], {
              description: 'The type of financial data represented by a data model.',
              default: undefined,
            }),
            { description: 'Data types that this condition applies to.' },
          ),
          description: t.Optional(
            t.String({ description: 'A short description of the semantics of this condition.' }),
          ),
          exchange: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
            }),
          ),
          id: t.Integer({
            maximum: 9007199254740991,
            description: 'An identifier used by Massive for this condition. Unique per data type.',
          }),
          legacy: t.Optional(
            t.Boolean({
              description:
                "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
            }),
          ),
          name: t.String({ example: 'Acquisition', description: 'The name of this condition.' }),
          sip_mapping: t.Object(
            {
              CTA: t.Optional(
                t.String({
                  description: 'Condition code from the Consolidated Tape Association (CTA).',
                }),
              ),
              OPRA: t.Optional(
                t.String({
                  description: 'Condition code from the Options Price Reporting Authority (OPRA).',
                }),
              ),
              UTP: t.Optional(t.String({ description: 'Condition code from UTP Plan (UTP).' })),
            },
            {
              description:
                'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
            },
          ),
          type: t.UnionEnum(
            [
              'sale_condition',
              'quote_condition',
              'sip_generated_flag',
              'financial_status_indicator',
              'short_sale_restriction_indicator',
              'settlement_condition',
              'market_condition',
              'trade_thru_exempt',
            ],
            {
              description: 'An identifier for a collection of related conditions.',
              default: undefined,
            },
          ),
          update_rules: t.Optional(
            t.Object(
              {
                consolidated: t.Object(
                  {
                    updates_high_low: t.Boolean({
                      description: 'Whether or not trades with this condition update the high/low.',
                    }),
                    updates_open_close: t.Boolean({
                      description:
                        'Whether or not trades with this condition update the open/close.',
                    }),
                    updates_volume: t.Boolean({
                      description: 'Whether or not trades with this condition update the volume.',
                    }),
                  },
                  {
                    description:
                      'Describes aggregation rules on a consolidated (all exchanges) basis.',
                  },
                ),
                market_center: t.Object(
                  {
                    updates_high_low: t.Boolean({
                      description: 'Whether or not trades with this condition update the high/low.',
                    }),
                    updates_open_close: t.Boolean({
                      description:
                        'Whether or not trades with this condition update the open/close.',
                    }),
                    updates_volume: t.Boolean({
                      description: 'Whether or not trades with this condition update the volume.',
                    }),
                  },
                  { description: 'Describes aggregation rules on a per-market-center basis.' },
                ),
              },
              { description: 'A list of aggregation rules.' },
            ),
          ),
        },
        {
          description:
            'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
        },
      ),
      { description: 'An array of conditions that match your query.' },
    ),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  ListDividendsQuery: t.Object({
    ticker: t.Optional(t.String()),
    ex_dividend_date: t.Optional(t.Date()),
    record_date: t.Optional(t.Date()),
    declaration_date: t.Optional(t.Date()),
    pay_date: t.Optional(t.Date()),
    frequency: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('12'),
              t.Literal('24'),
              t.Literal('52'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 12, 24, 52], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 12 | 24 | 52 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    cash_amount: t.Optional(t.Number()),
    dividend_type: t.Optional(
      t.UnionEnum(['CD', 'SC', 'LT', 'ST'], {
        description:
          'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
        default: undefined,
      }),
    ),
    'ticker.gte': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ex_dividend_date.gte': t.Optional(t.Date()),
    'ex_dividend_date.gt': t.Optional(t.Date()),
    'ex_dividend_date.lte': t.Optional(t.Date()),
    'ex_dividend_date.lt': t.Optional(t.Date()),
    'record_date.gte': t.Optional(t.Date()),
    'record_date.gt': t.Optional(t.Date()),
    'record_date.lte': t.Optional(t.Date()),
    'record_date.lt': t.Optional(t.Date()),
    'declaration_date.gte': t.Optional(t.Date()),
    'declaration_date.gt': t.Optional(t.Date()),
    'declaration_date.lte': t.Optional(t.Date()),
    'declaration_date.lt': t.Optional(t.Date()),
    'pay_date.gte': t.Optional(t.Date()),
    'pay_date.gt': t.Optional(t.Date()),
    'pay_date.lte': t.Optional(t.Date()),
    'pay_date.lt': t.Optional(t.Date()),
    'cash_amount.gte': t.Optional(t.Number()),
    'cash_amount.gt': t.Optional(t.Number()),
    'cash_amount.lte': t.Optional(t.Number()),
    'cash_amount.lt': t.Optional(t.Number()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'ex_dividend_date',
          'pay_date',
          'declaration_date',
          'record_date',
          'cash_amount',
          'ticker',
        ],
        { example: 'ex_dividend_date', default: 'ex_dividend_date' },
      ),
    ),
  }),
  ListDividendsResponse200: t.Object(
    {
      next_url: t.Optional(
        t.String({
          description: 'If present, this value can be used to fetch the next page of data.',
        }),
      ),
      request_id: t.String({ description: 'A request id assigned by the server.' }),
      results: t.Optional(
        t.Array(
          t.Object({
            cash_amount: t.Number({
              description: 'The cash amount of the dividend per share owned.',
            }),
            currency: t.Optional(
              t.String({ description: 'The currency in which the dividend is paid.' }),
            ),
            declaration_date: t.Optional(
              t.String({ description: 'The date that the dividend was announced.' }),
            ),
            dividend_type: t.UnionEnum(['CD', 'SC', 'LT', 'ST'], {
              description:
                'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
              default: undefined,
            }),
            ex_dividend_date: t.String({
              description:
                'The date that the stock first trades without the dividend, determined by the exchange.',
            }),
            frequency: t.Integer({
              maximum: 9007199254740991,
              description:
                'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
            }),
            id: t.String({ description: 'The unique identifier of the dividend.' }),
            pay_date: t.Optional(
              t.String({ description: 'The date that the dividend is paid out.' }),
            ),
            record_date: t.Optional(
              t.String({
                description:
                  'The date that the stock must be held to receive the dividend, set by the company.',
              }),
            ),
            ticker: t.String({ description: 'The ticker symbol of the dividend.' }),
          }),
          { description: 'An array of results containing the requested data.' },
        ),
      ),
      status: t.Optional(t.String({ description: "The status of this request's response." })),
    },
    {
      example: {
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
      description: 'A list of dividends.',
    },
  ),
  ListExchangesQuery: t.Object({
    asset_class: t.Optional(
      t.UnionEnum(['stocks', 'options', 'crypto', 'fx', 'futures'], {
        example: 'stocks',
        description: 'An identifier for a group of similar financial instruments.',
        default: undefined,
      }),
    ),
    locale: t.Optional(
      t.UnionEnum(['us', 'global'], {
        example: 'us',
        description: 'An identifier for a geographical location.',
        default: undefined,
      }),
    ),
  }),
  ListExchangesResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of results for this request.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            acronym: t.Optional(
              t.String({
                example: 'AMEX',
                description: 'A commonly used abbreviation for this exchange.',
              }),
            ),
            asset_class: t.UnionEnum(['stocks', 'options', 'crypto', 'fx', 'futures'], {
              example: 'stocks',
              description: 'An identifier for a group of similar financial instruments.',
              default: undefined,
            }),
            id: t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'A unique identifier used by Massive for this exchange.',
            }),
            locale: t.UnionEnum(['us', 'global'], {
              example: 'us',
              description: 'An identifier for a geographical location.',
              default: undefined,
            }),
            mic: t.Optional(
              t.String({
                example: 'XASE',
                description: 'The Market Identifier Code of this exchange (see ISO 10383).',
              }),
            ),
            name: t.String({
              example: 'NYSE American, LLC',
              description: 'Name of this exchange.',
            }),
            operating_mic: t.Optional(
              t.String({
                example: 'XNYS',
                description: 'The MIC of the entity that operates this exchange.',
              }),
            ),
            participant_id: t.Optional(
              t.String({
                example: 'A',
                description: "The ID used by SIP's to represent this exchange.",
              }),
            ),
            type: t.UnionEnum(['exchange', 'TRF', 'SIP'], {
              example: 'exchange',
              description: 'Represents the type of exchange.',
              default: undefined,
            }),
            url: t.Optional(
              t.String({
                example: 'https://www.nyse.com/markets/nyse-american',
                description: "A link to this exchange's website, if one exists.",
              }),
            ),
          },
          { description: 'An entity that reports trades.' },
        ),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  ListExchangesResponse400: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of results for this request.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  ListExchangesResponsedefault: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of results for this request.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  ListOptionsContractsQuery: t.Object({
    underlying_ticker: t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    contract_type: t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    expiration_date: t.Optional(t.String()),
    as_of: t.Optional(t.String()),
    strike_price: t.Optional(t.Number()),
    expired: t.Optional(t.Boolean()),
    'underlying_ticker.gte': t.Optional(t.String()),
    'underlying_ticker.gt': t.Optional(t.String()),
    'underlying_ticker.lte': t.Optional(t.String()),
    'underlying_ticker.lt': t.Optional(t.String()),
    'expiration_date.gte': t.Optional(t.String()),
    'expiration_date.gt': t.Optional(t.String()),
    'expiration_date.lte': t.Optional(t.String()),
    'expiration_date.lt': t.Optional(t.String()),
    'strike_price.gte': t.Optional(t.Number()),
    'strike_price.gt': t.Optional(t.Number()),
    'strike_price.lte': t.Optional(t.Number()),
    'strike_price.lt': t.Optional(t.Number()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(['ticker', 'underlying_ticker', 'expiration_date', 'strike_price'], {
        example: 'ticker',
        default: 'ticker',
      }),
    ),
  }),
  ListOptionsContractsResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            additional_underlyings: t.Optional(
              t.Array(
                t.Object({
                  amount: t.Optional(
                    t.Number({
                      description:
                        'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                    }),
                  ),
                  type: t.Optional(
                    t.String({
                      description:
                        'The type of the additional underlying asset, either equity or currency.',
                    }),
                  ),
                  underlying: t.Optional(
                    t.String({ description: 'The name of the additional underlying asset.' }),
                  ),
                }),
                {
                  description:
                    'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                },
              ),
            ),
            cfi: t.Optional(
              t.String({
                description:
                  'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
              }),
            ),
            company_ticker: t.Optional(
              t.String({
                description:
                  'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
              }),
            ),
            contract_type: t.Optional(
              t.String({
                description:
                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
              }),
            ),
            correction: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The correction number for this option contract.',
              }),
            ),
            exercise_style: t.Optional(
              t.UnionEnum(['american', 'european', 'bermudan'], {
                description:
                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                default: undefined,
              }),
            ),
            expiration_date: t.Optional(
              t.String({ description: "The contract's expiration date in YYYY-MM-DD format." }),
            ),
            metric: t.Optional(
              t.String({
                description:
                  'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
              }),
            ),
            primary_exchange: t.Optional(
              t.String({
                description:
                  'The MIC code of the primary exchange that this contract is listed on.',
              }),
            ),
            report_time: t.Optional(
              t.UnionEnum(['AM', 'PM'], {
                description:
                  'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                default: undefined,
              }),
            ),
            reporting_period: t.Optional(
              t.String({
                description:
                  'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
              }),
            ),
            scale: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
              }),
            ),
            shares_per_contract: t.Optional(
              t.Number({ description: 'The number of shares per contract for this contract.' }),
            ),
            strike_price: t.Optional(
              t.Number({ description: 'The strike price of the option contract.' }),
            ),
            ticker: t.Optional(t.String({ description: 'The ticker for the option contract.' })),
            type: t.Optional(
              t.UnionEnum(['standard', 'binary'], {
                description:
                  'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                default: undefined,
              }),
            ),
            underlying_ticker: t.Optional(
              t.String({
                description: 'The underlying ticker that the option contract relates to.',
              }),
            ),
            underlying_type: t.Optional(
              t.UnionEnum(['kpi', 'equity'], {
                description:
                  'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                default: undefined,
              }),
            ),
          },
          { description: 'Contains the requested data for the specified options contract.' },
        ),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
  GetOptionsContractParams: t.Object({ options_ticker: t.String() }),
  GetOptionsContractQuery: t.Object({ as_of: t.Optional(t.String()) }),
  GetOptionsContractResponse200: t.Object({
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Object(
        {
          additional_underlyings: t.Optional(
            t.Array(
              t.Object({
                amount: t.Optional(
                  t.Number({
                    description:
                      'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                  }),
                ),
                type: t.Optional(
                  t.String({
                    description:
                      'The type of the additional underlying asset, either equity or currency.',
                  }),
                ),
                underlying: t.Optional(
                  t.String({ description: 'The name of the additional underlying asset.' }),
                ),
              }),
              {
                description:
                  'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
              },
            ),
          ),
          cfi: t.Optional(
            t.String({
              description:
                'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
            }),
          ),
          company_ticker: t.Optional(
            t.String({
              description:
                'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
            }),
          ),
          contract_type: t.Optional(
            t.String({
              description:
                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
            }),
          ),
          correction: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The correction number for this option contract.',
            }),
          ),
          exercise_style: t.Optional(
            t.UnionEnum(['american', 'european', 'bermudan'], {
              description:
                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
              default: undefined,
            }),
          ),
          expiration_date: t.Optional(
            t.String({ description: "The contract's expiration date in YYYY-MM-DD format." }),
          ),
          metric: t.Optional(
            t.String({
              description:
                'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
            }),
          ),
          primary_exchange: t.Optional(
            t.String({
              description: 'The MIC code of the primary exchange that this contract is listed on.',
            }),
          ),
          report_time: t.Optional(
            t.UnionEnum(['AM', 'PM'], {
              description:
                'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
              default: undefined,
            }),
          ),
          reporting_period: t.Optional(
            t.String({
              description:
                'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
            }),
          ),
          scale: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
            }),
          ),
          shares_per_contract: t.Optional(
            t.Number({ description: 'The number of shares per contract for this contract.' }),
          ),
          strike_price: t.Optional(
            t.Number({ description: 'The strike price of the option contract.' }),
          ),
          ticker: t.Optional(t.String({ description: 'The ticker for the option contract.' })),
          type: t.Optional(
            t.UnionEnum(['standard', 'binary'], {
              description:
                'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
              default: undefined,
            }),
          ),
          underlying_ticker: t.Optional(
            t.String({ description: 'The underlying ticker that the option contract relates to.' }),
          ),
          underlying_type: t.Optional(
            t.UnionEnum(['kpi', 'equity'], {
              description:
                'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
              default: undefined,
            }),
          ),
        },
        { description: 'Contains the requested data for the specified options contract.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
  ListStockSplitsQuery: t.Object({
    ticker: t.Optional(t.String()),
    execution_date: t.Optional(t.Date()),
    reverse_split: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    'ticker.gte': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'execution_date.gte': t.Optional(t.Date()),
    'execution_date.gt': t.Optional(t.Date()),
    'execution_date.lte': t.Optional(t.Date()),
    'execution_date.lt': t.Optional(t.Date()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(['execution_date', 'ticker'], {
        example: 'execution_date',
        default: 'execution_date',
      }),
    ),
  }),
  ListStockSplitsResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
          execution_date: t.String({
            description:
              'The execution date of the stock split. On this date the stock split was applied.',
          }),
          id: t.String({ description: 'The unique identifier for this stock split.' }),
          split_from: t.Number({
            format: 'float',
            description:
              'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
          }),
          split_to: t.Number({
            format: 'float',
            description:
              'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
          }),
          ticker: t.String({ description: 'The ticker symbol of the stock split.' }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
  ListTickersQuery: t.Object({
    ticker: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    market: t.Optional(
      t.UnionEnum(['stocks', 'crypto', 'fx', 'otc', 'indices'], { default: undefined }),
    ),
    exchange: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    cik: t.Optional(t.String()),
    date: t.Optional(t.Date()),
    search: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 100, default: 100 })),
    sort: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'ticker', default: 'ticker' },
      ),
    ),
  }),
  ListTickersResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results for this request.',
      }),
    ),
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
          active: t.Optional(
            t.Boolean({
              description:
                'Whether or not the asset is actively traded. False means the asset has been delisted.',
            }),
          ),
          base_currency_name: t.Optional(
            t.String({
              description: 'The name of the currency that this asset is priced against.',
            }),
          ),
          base_currency_symbol: t.Optional(
            t.String({
              description: 'The ISO 4217 code of the currency that this asset is priced against.',
            }),
          ),
          cik: t.Optional(
            t.String({
              description:
                'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
            }),
          ),
          composite_figi: t.Optional(
            t.String({
              description:
                'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            }),
          ),
          currency_name: t.Optional(
            t.String({ description: 'The name of the currency that this asset is traded with.' }),
          ),
          currency_symbol: t.Optional(
            t.String({
              description: 'The ISO 4217 code of the currency that this asset is traded with.',
            }),
          ),
          delisted_utc: t.Optional(
            t.Date({ description: 'The last date that the asset was traded.' }),
          ),
          last_updated_utc: t.Optional(
            t.Date({ description: 'The information is accurate up to this time.' }),
          ),
          locale: t.UnionEnum(['us', 'global'], {
            description: 'The locale of the asset.',
            default: undefined,
          }),
          market: t.UnionEnum(['stocks', 'crypto', 'fx', 'otc', 'indices'], {
            description: 'The market type of the asset.',
            default: undefined,
          }),
          name: t.String({
            description:
              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
          }),
          primary_exchange: t.Optional(
            t.String({
              description: 'The ISO code of the primary listing exchange for this asset.',
            }),
          ),
          share_class_figi: t.Optional(
            t.String({
              description:
                'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            }),
          ),
          ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
          type: t.Optional(
            t.String({
              description:
                'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
            }),
          ),
        }),
        {
          description:
            'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
        },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
  ListTickerTypesQuery: t.Object({
    asset_class: t.Optional(
      t.UnionEnum(['stocks', 'options', 'crypto', 'fx', 'indices'], {
        example: 'stocks',
        description: 'An identifier for a group of similar financial instruments.',
        default: undefined,
      }),
    ),
    locale: t.Optional(
      t.UnionEnum(['us', 'global'], {
        example: 'us',
        description: 'An identifier for a geographical location.',
        default: undefined,
      }),
    ),
  }),
  ListTickerTypesResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of results for this request.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            asset_class: t.UnionEnum(['stocks', 'options', 'crypto', 'fx', 'indices'], {
              example: 'stocks',
              description: 'An identifier for a group of similar financial instruments.',
              default: undefined,
            }),
            code: t.String({
              example: 'CS',
              description: 'A code used by Massive to refer to this ticker type.',
            }),
            description: t.String({
              example: 'Common Stock',
              description: 'A short description of this ticker type.',
            }),
            locale: t.UnionEnum(['us', 'global'], {
              example: 'us',
              description: 'An identifier for a geographical location.',
              default: undefined,
            }),
          },
          { description: 'Describes the type of financial instrument represented by a ticker.' },
        ),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  ListTickerTypesResponse400: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of results for this request.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  ListTickerTypesResponsedefault: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of results for this request.',
      }),
    ),
    request_id: t.String({
      example: '31d59dda-80e5-4721-8496-d0d32a654afe',
      description: 'A request ID assigned by the server.',
    }),
    status: t.String({ example: 'OK', description: "The status of this request's response." }),
  }),
  GetTickerParams: t.Object({ ticker: t.String() }),
  GetTickerQuery: t.Object({ date: t.Optional(t.Date()) }),
  GetTickerResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results for this request.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Object(
        {
          active: t.Boolean({
            description:
              'Whether or not the asset is actively traded. False means the asset has been delisted.',
          }),
          address: t.Optional(
            t.Object(
              {
                address1: t.Optional(
                  t.String({
                    description: "The first line of the company's headquarters address.",
                  }),
                ),
                address2: t.Optional(
                  t.String({
                    description:
                      "The second line of the company's headquarters address, if applicable.",
                  }),
                ),
                city: t.Optional(
                  t.String({ description: "The city of the company's headquarters address." }),
                ),
                postal_code: t.Optional(
                  t.String({
                    description: "The postal code of the company's headquarters address.",
                  }),
                ),
                state: t.Optional(
                  t.String({ description: "The state of the company's headquarters address." }),
                ),
              },
              { description: 'Company headquarters address details.' },
            ),
          ),
          branding: t.Optional(
            t.Object(
              {
                icon_url: t.Optional(
                  t.String({
                    description:
                      "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
                  }),
                ),
                logo_url: t.Optional(
                  t.String({
                    description:
                      'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
                  }),
                ),
              },
              { description: 'Provides URLs aiding in visual identification.' },
            ),
          ),
          cik: t.Optional(
            t.String({
              description:
                'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
            }),
          ),
          composite_figi: t.Optional(
            t.String({
              description:
                'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            }),
          ),
          currency_name: t.String({
            description: 'The name of the currency that this asset is traded with.',
          }),
          delisted_utc: t.Optional(
            t.Date({ description: 'The last date that the asset was traded.' }),
          ),
          description: t.Optional(
            t.String({ description: 'A description of the company and what they do/offer.' }),
          ),
          homepage_url: t.Optional(
            t.String({ description: "The URL of the company's website homepage." }),
          ),
          list_date: t.Optional(
            t.String({
              description:
                "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
            }),
          ),
          locale: t.UnionEnum(['us', 'global'], {
            description: 'The locale of the asset.',
            default: undefined,
          }),
          market: t.UnionEnum(['stocks', 'crypto', 'fx', 'otc', 'indices'], {
            description: 'The market type of the asset.',
            default: undefined,
          }),
          market_cap: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The most recent close price of the ticker multiplied by weighted outstanding shares.',
            }),
          ),
          name: t.String({
            description:
              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
          }),
          phone_number: t.Optional(
            t.String({ description: 'The phone number for the company behind this ticker.' }),
          ),
          primary_exchange: t.Optional(
            t.String({
              description: 'The ISO code of the primary listing exchange for this asset.',
            }),
          ),
          round_lot: t.Optional(
            t.Number({ format: 'double', description: 'Round lot size of this security.' }),
          ),
          share_class_figi: t.Optional(
            t.String({
              description:
                'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            }),
          ),
          share_class_shares_outstanding: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The recorded number of outstanding shares for this particular share class.',
            }),
          ),
          sic_code: t.Optional(
            t.String({
              description:
                'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
            }),
          ),
          sic_description: t.Optional(
            t.String({ description: "A description of this ticker's SIC code." }),
          ),
          ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
          ticker_root: t.Optional(
            t.String({
              description: 'The root of a specified ticker. For example, the root of BRK.A is BRK.',
            }),
          ),
          ticker_suffix: t.Optional(
            t.String({
              description:
                'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
            }),
          ),
          total_employees: t.Optional(
            t.Number({ description: 'The approximate number of employees for the company.' }),
          ),
          type: t.Optional(
            t.String({
              description:
                'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
            }),
          ),
          weighted_shares_outstanding: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
            }),
          ),
        },
        { description: 'Ticker with details.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
  SnapshotsQuery: t.Object({
    ticker: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['stocks', 'options', 'crypto', 'fx', 'indices'], { default: undefined }),
    ),
    'ticker.gte': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 250, example: 10, default: 10 })),
    sort: t.Optional(t.Literal('ticker', { example: 'ticker', default: 'ticker' })),
  }),
  SnapshotsResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Optional(
      t.Array(
        t.Object({
          break_even_price: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
            }),
          ),
          details: t.Optional(
            t.Object(
              {
                contract_type: t.UnionEnum(['put', 'call', 'other'], {
                  description:
                    'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                  default: undefined,
                }),
                exercise_style: t.UnionEnum(['american', 'european', 'bermudan'], {
                  description:
                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                  default: undefined,
                }),
                expiration_date: t.Date({
                  description: "The contract's expiration date in YYYY-MM-DD format.",
                }),
                shares_per_contract: t.Number({
                  description: 'The number of shares per contract for this contract.',
                }),
                strike_price: t.Number({
                  format: 'double',
                  description: 'The strike price of the option contract.',
                }),
              },
              { description: 'The details for this contract.' },
            ),
          ),
          error: t.Optional(t.String({ description: 'The error while looking for this ticker.' })),
          fmv: t.Optional(
            t.Number({
              description:
                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          fmv_last_updated: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
            }),
          ),
          greeks: t.Optional(
            t.Object(
              {
                delta: t.Number({
                  format: 'double',
                  description:
                    "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                }),
                gamma: t.Number({
                  format: 'double',
                  description:
                    'The change in delta per $0.01 change in the price of the underlying asset.',
                }),
                theta: t.Number({
                  format: 'double',
                  description: "The change in the option's price per day.",
                }),
                vega: t.Number({
                  format: 'double',
                  description: "The change in the option's price per 1% increment in volatility.",
                }),
              },
              {
                description:
                  'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
              },
            ),
          ),
          implied_volatility: t.Optional(
            t.Number({
              format: 'double',
              description:
                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
            }),
          ),
          last_minute: t.Optional(
            t.Object(
              {
                close: t.Number({
                  format: 'double',
                  description: 'The closing value for the minute aggreate.',
                }),
                decimal_volume: t.Optional(
                  t.String({
                    description:
                      'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                  }),
                ),
                high: t.Number({
                  format: 'double',
                  description: 'The highest value for the minute aggregate.',
                }),
                low: t.Number({
                  format: 'double',
                  description: 'The lowest value for the minute aggregate.',
                }),
                open: t.Number({
                  format: 'double',
                  description: 'The open value for the minute aggregate.',
                }),
                transactions: t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description:
                    'The number of transactions that took place within the minute aggregate.',
                }),
                volume: t.Number({
                  format: 'double',
                  description: 'The trading volume for the minute aggregate.',
                }),
                vwap: t.Number({
                  format: 'double',
                  description:
                    'The trading volume weighted average price for the minute aggregate.',
                }),
              },
              { description: 'The most recent minute aggregate for this stock.' },
            ),
          ),
          last_quote: t.Optional(
            t.Object(
              {
                ask: t.Number({ format: 'double', description: 'The ask price.' }),
                ask_exchange: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                ),
                ask_size: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
                  }),
                ),
                bid: t.Number({ format: 'double', description: 'The bid price.' }),
                bid_exchange: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                ),
                bid_size: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
                  }),
                ),
                last_updated: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'The nanosecond timestamp of when this information was updated.',
                }),
                midpoint: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The average of the bid and ask price.',
                  }),
                ),
                timeframe: t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                  description: 'The time relevance of the data.',
                  default: undefined,
                }),
              },
              {
                description:
                  'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
              },
            ),
          ),
          last_trade: t.Optional(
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
                        'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                    },
                  ),
                ),
                decimal_size: t.Optional(
                  t.String({
                    description:
                      'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                  }),
                ),
                exchange: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    description:
                      'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
                  }),
                ),
                last_updated: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'The nanosecond timestamp of when this information was updated.',
                  }),
                ),
                participant_timestamp: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description:
                      'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                  }),
                ),
                price: t.Number({
                  format: 'double',
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                }),
                sip_timestamp: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                  }),
                ),
                size: t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description: 'The size of a trade (also known as volume).',
                }),
                timeframe: t.Optional(
                  t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                    description: 'The time relevance of the data.',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'The most recent quote for this contract. This is only returned if your current plan includes trades.',
              },
            ),
          ),
          last_updated: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'The nanosecond timestamp of when this information was updated.',
            }),
          ),
          market_status: t.Optional(
            t.String({
              description:
                'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
            }),
          ),
          message: t.Optional(
            t.String({ description: 'The error message while looking for this ticker.' }),
          ),
          name: t.Optional(t.String({ description: 'The name of this contract.' })),
          open_interest: t.Optional(
            t.Number({
              format: 'double',
              description: 'The quantity of this contract held at the end of the last trading day.',
            }),
          ),
          session: t.Optional(
            t.Object(
              {
                change: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The value of the price change for the asset from the previous trading day.',
                  }),
                ),
                change_percent: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The percent of the price change for the asset from the previous trading day.',
                  }),
                ),
                close: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The closing price of the asset for the day.',
                  }),
                ),
                decimal_volume: t.Optional(
                  t.String({
                    description:
                      'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
                  }),
                ),
                early_trading_change: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
                  }),
                ),
                early_trading_change_percent: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "Today's early trading change as a percentage of `previous_close`.",
                  }),
                ),
                high: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The highest price of the asset for the day.',
                  }),
                ),
                last_updated: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description:
                      "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                  }),
                ),
                late_trading_change: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
                  }),
                ),
                late_trading_change_percent: t.Optional(
                  t.Number({
                    format: 'double',
                    description: "Today's late trading change as a percentage of today's `close`.",
                  }),
                ),
                low: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The lowest price of the asset for the day.',
                  }),
                ),
                open: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The open price of the asset for the day.',
                  }),
                ),
                overnight_trading_change: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
                  }),
                ),
                overnight_trading_change_percent: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "Today's overnight trading change as a percentage of `previous_close`.",
                  }),
                ),
                previous_close: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
                  }),
                ),
                price: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The price of the most recent trade or bid price for this asset.',
                  }),
                ),
                regular_trading_change: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
                  }),
                ),
                regular_trading_change_percent: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "Today's regular trading change as a percentage of `previous_close`.",
                  }),
                ),
                volume: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
                  }),
                ),
                vwap: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
                  }),
                ),
              },
              {
                description:
                  "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
              },
            ),
          ),
          ticker: t.String({ description: 'The ticker symbol for the asset.' }),
          timeframe: t.Optional(
            t.UnionEnum(['DELAYED', 'REAL-TIME'], {
              description: 'The time relevance of the data.',
              default: undefined,
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['stocks', 'options', 'fx', 'crypto', 'indices'], {
              description: 'The asset class for this ticker.',
              default: undefined,
            }),
          ),
          underlying_asset: t.Optional(
            t.Object(
              {
                change_to_break_even: t.Number({
                  format: 'double',
                  description: 'The change in price for the contract to break even.',
                }),
                last_updated: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'The nanosecond timestamp of when this information was updated.',
                  }),
                ),
                price: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                  }),
                ),
                ticker: t.String({
                  description: "The ticker symbol for the contract's underlying asset.",
                }),
                timeframe: t.Optional(
                  t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                    description: 'The time relevance of the data.',
                    default: undefined,
                  }),
                ),
                value: t.Optional(
                  t.Number({ format: 'double', description: 'The value of the underlying index.' }),
                ),
              },
              {
                description:
                  'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
              },
            ),
          ),
          value: t.Optional(t.Number({ description: 'Value of Index.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  IndicesSnapshotQuery: t.Object({
    'ticker.any_of': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 250, example: 10, default: 10 })),
    sort: t.Optional(t.Literal('ticker', { example: 'ticker', default: 'ticker' })),
  }),
  IndicesSnapshotResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Optional(
      t.Array(
        t.Object({
          error: t.Optional(t.String({ description: 'The error while looking for this ticker.' })),
          last_updated: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'The nanosecond timestamp of when this information was updated.',
            }),
          ),
          market_status: t.Optional(
            t.String({ description: 'The market status for the market that trades this ticker.' }),
          ),
          message: t.Optional(
            t.String({ description: 'The error message while looking for this ticker.' }),
          ),
          name: t.Optional(t.String({ description: 'Name of Index.' })),
          session: t.Optional(
            t.Object(
              {
                change: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The value of the change for the index from the previous trading day.',
                  }),
                ),
                change_percent: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The percent of the change for the index from the previous trading day.',
                  }),
                ),
                close: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The closing value for the index of the day.',
                  }),
                ),
                high: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The highest value for the index of the day.',
                  }),
                ),
                low: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The lowest value for the index of the day.',
                  }),
                ),
                open: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The open value for the index of the day.',
                  }),
                ),
                previous_close: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'The closing value for the index of previous trading day.',
                  }),
                ),
              },
              {
                description:
                  'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
              },
            ),
          ),
          ticker: t.String({ description: 'Ticker of asset queried.' }),
          timeframe: t.Optional(
            t.UnionEnum(['DELAYED', 'REAL-TIME'], {
              description: 'The time relevance of the data.',
              default: undefined,
            }),
          ),
          type: t.Optional(t.Literal('indices', { description: 'The indices market.' })),
          value: t.Optional(t.Number({ description: 'Value of Index.' })),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  OptionsChainParams: t.Object({ underlyingAsset: t.String() }),
  OptionsChainQuery: t.Object({
    strike_price: t.Optional(t.Number()),
    expiration_date: t.Optional(t.String()),
    contract_type: t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    'strike_price.gte': t.Optional(t.Number()),
    'strike_price.gt': t.Optional(t.Number()),
    'strike_price.lte': t.Optional(t.Number()),
    'strike_price.lt': t.Optional(t.Number()),
    'expiration_date.gte': t.Optional(t.String()),
    'expiration_date.gt': t.Optional(t.String()),
    'expiration_date.lte': t.Optional(t.String()),
    'expiration_date.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 250, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(['ticker', 'expiration_date', 'strike_price'], {
        example: 'ticker',
        default: 'ticker',
      }),
    ),
  }),
  OptionsChainResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            break_even_price: t.Number({
              format: 'double',
              description:
                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
            }),
            day: t.Object(
              {
                change: t.Number({
                  format: 'double',
                  description:
                    'The value of the price change for the contract from the previous trading day.',
                }),
                change_percent: t.Number({
                  format: 'double',
                  description:
                    'The percent of the price change for the contract from the previous trading day.',
                }),
                close: t.Number({
                  format: 'double',
                  description: 'The closing price for the contract of the day.',
                }),
                high: t.Number({
                  format: 'double',
                  description: 'The highest price for the contract of the day.',
                }),
                last_updated: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'The nanosecond timestamp of when this information was updated.',
                  }),
                ),
                low: t.Number({
                  format: 'double',
                  description: 'The lowest price for the contract of the day.',
                }),
                open: t.Number({
                  format: 'double',
                  description: 'The open price for the contract of the day.',
                }),
                previous_close: t.Number({
                  format: 'double',
                  description: 'The closing price for the contract of previous trading day.',
                }),
                volume: t.Number({
                  format: 'double',
                  description: 'The trading volume for the contract of the day.',
                }),
                vwap: t.Number({
                  format: 'double',
                  description:
                    'The trading volume weighted average price for the contract of the day.',
                }),
              },
              { description: 'The most recent daily bar for this contract.' },
            ),
            details: t.Object(
              {
                contract_type: t.UnionEnum(['put', 'call', 'other'], {
                  description:
                    'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                  default: undefined,
                }),
                exercise_style: t.UnionEnum(['american', 'european', 'bermudan'], {
                  description:
                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                  default: undefined,
                }),
                expiration_date: t.Date({
                  description: "The contract's expiration date in YYYY-MM-DD format.",
                }),
                shares_per_contract: t.Number({
                  description: 'The number of shares per contract for this contract.',
                }),
                strike_price: t.Number({
                  format: 'double',
                  description: 'The strike price of the option contract.',
                }),
                ticker: t.String({ description: 'The ticker symbol for the asset.' }),
              },
              { description: 'The details for this contract.' },
            ),
            fmv: t.Optional(
              t.Number({
                description:
                  'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              }),
            ),
            fmv_last_updated: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
              }),
            ),
            greeks: t.Optional(
              t.Object(
                {
                  delta: t.Number({
                    format: 'double',
                    description:
                      "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                  }),
                  gamma: t.Number({
                    format: 'double',
                    description:
                      'The change in delta per $0.01 change in the price of the underlying asset.',
                  }),
                  theta: t.Number({
                    format: 'double',
                    description: "The change in the option's price per day.",
                  }),
                  vega: t.Number({
                    format: 'double',
                    description: "The change in the option's price per 1% increment in volatility.",
                  }),
                },
                {
                  description:
                    'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                },
              ),
            ),
            implied_volatility: t.Optional(
              t.Number({
                format: 'double',
                description:
                  "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
              }),
            ),
            last_quote: t.Object(
              {
                ask: t.Number({ format: 'double', description: 'The ask price.' }),
                ask_exchange: t.Optional(
                  t.Number({
                    format: 'int32',
                    description:
                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                ),
                ask_size: t.Number({ format: 'double', description: 'The ask size.' }),
                bid: t.Number({ format: 'double', description: 'The bid price.' }),
                bid_exchange: t.Optional(
                  t.Number({
                    format: 'int32',
                    description:
                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                ),
                bid_size: t.Number({ format: 'double', description: 'The bid size.' }),
                last_updated: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'The nanosecond timestamp of when this information was updated.',
                  }),
                ),
                midpoint: t.Number({
                  format: 'double',
                  description: 'The average of the bid and ask price.',
                }),
                timeframe: t.Optional(
                  t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                    description: 'The time relevance of the data.',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
              },
            ),
            last_trade: t.Optional(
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
                          'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                      },
                    ),
                  ),
                  exchange: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                  }),
                  price: t.Number({
                    format: 'double',
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                  }),
                  sip_timestamp: t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description:
                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                  }),
                  size: t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description: 'The size of a trade (also known as volume).',
                  }),
                  timeframe: t.Optional(
                    t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                      description: 'The time relevance of the data.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  description:
                    'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                },
              ),
            ),
            open_interest: t.Number({
              format: 'double',
              description: 'The quantity of this contract held at the end of the last trading day.',
            }),
            underlying_asset: t.Object(
              {
                change_to_break_even: t.Number({
                  format: 'double',
                  description: 'The change in price for the contract to break even.',
                }),
                last_updated: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'The nanosecond timestamp of when this information was updated.',
                  }),
                ),
                price: t.Optional(
                  t.Number({
                    format: 'double',
                    description:
                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                  }),
                ),
                ticker: t.String({
                  description: "The ticker symbol for the contract's underlying asset.",
                }),
                timeframe: t.Optional(
                  t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                    description: 'The time relevance of the data.',
                    default: undefined,
                  }),
                ),
                value: t.Optional(
                  t.Number({ format: 'double', description: 'The value of the underlying index.' }),
                ),
              },
              {
                description:
                  'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
              },
            ),
          },
          { description: 'Contains the requested snapshot data for the specified contract.' },
        ),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  OptionContractParams: t.Object({ underlyingAsset: t.String(), optionContract: t.String() }),
  OptionContractResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Optional(
      t.Object(
        {
          break_even_price: t.Number({
            format: 'double',
            description:
              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
          }),
          day: t.Object(
            {
              change: t.Number({
                format: 'double',
                description:
                  'The value of the price change for the contract from the previous trading day.',
              }),
              change_percent: t.Number({
                format: 'double',
                description:
                  'The percent of the price change for the contract from the previous trading day.',
              }),
              close: t.Number({
                format: 'double',
                description: 'The closing price for the contract of the day.',
              }),
              high: t.Number({
                format: 'double',
                description: 'The highest price for the contract of the day.',
              }),
              last_updated: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'The nanosecond timestamp of when this information was updated.',
                }),
              ),
              low: t.Number({
                format: 'double',
                description: 'The lowest price for the contract of the day.',
              }),
              open: t.Number({
                format: 'double',
                description: 'The open price for the contract of the day.',
              }),
              previous_close: t.Number({
                format: 'double',
                description: 'The closing price for the contract of previous trading day.',
              }),
              volume: t.Number({
                format: 'double',
                description: 'The trading volume for the contract of the day.',
              }),
              vwap: t.Number({
                format: 'double',
                description:
                  'The trading volume weighted average price for the contract of the day.',
              }),
            },
            { description: 'The most recent daily bar for this contract.' },
          ),
          details: t.Object(
            {
              contract_type: t.UnionEnum(['put', 'call', 'other'], {
                description:
                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                default: undefined,
              }),
              exercise_style: t.UnionEnum(['american', 'european', 'bermudan'], {
                description:
                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                default: undefined,
              }),
              expiration_date: t.Date({
                description: "The contract's expiration date in YYYY-MM-DD format.",
              }),
              shares_per_contract: t.Number({
                description: 'The number of shares per contract for this contract.',
              }),
              strike_price: t.Number({
                format: 'double',
                description: 'The strike price of the option contract.',
              }),
              ticker: t.String({ description: 'The ticker symbol for the asset.' }),
            },
            { description: 'The details for this contract.' },
          ),
          fmv: t.Optional(
            t.Number({
              description:
                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            }),
          ),
          fmv_last_updated: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
            }),
          ),
          greeks: t.Optional(
            t.Object(
              {
                delta: t.Number({
                  format: 'double',
                  description:
                    "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                }),
                gamma: t.Number({
                  format: 'double',
                  description:
                    'The change in delta per $0.01 change in the price of the underlying asset.',
                }),
                theta: t.Number({
                  format: 'double',
                  description: "The change in the option's price per day.",
                }),
                vega: t.Number({
                  format: 'double',
                  description: "The change in the option's price per 1% increment in volatility.",
                }),
              },
              {
                description:
                  'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
              },
            ),
          ),
          implied_volatility: t.Optional(
            t.Number({
              format: 'double',
              description:
                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
            }),
          ),
          last_quote: t.Object(
            {
              ask: t.Number({ format: 'double', description: 'The ask price.' }),
              ask_exchange: t.Optional(
                t.Number({
                  format: 'int32',
                  description:
                    'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              ),
              ask_size: t.Number({ format: 'double', description: 'The ask size.' }),
              bid: t.Number({ format: 'double', description: 'The bid price.' }),
              bid_exchange: t.Optional(
                t.Number({
                  format: 'int32',
                  description:
                    'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
              ),
              bid_size: t.Number({ format: 'double', description: 'The bid size.' }),
              last_updated: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'The nanosecond timestamp of when this information was updated.',
                }),
              ),
              midpoint: t.Number({
                format: 'double',
                description: 'The average of the bid and ask price.',
              }),
              timeframe: t.Optional(
                t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                  description: 'The time relevance of the data.',
                  default: undefined,
                }),
              ),
            },
            {
              description:
                'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
            },
          ),
          last_trade: t.Optional(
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
                        'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                    },
                  ),
                ),
                exchange: t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                }),
                price: t.Number({
                  format: 'double',
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                }),
                sip_timestamp: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                }),
                size: t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description: 'The size of a trade (also known as volume).',
                }),
                timeframe: t.Optional(
                  t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                    description: 'The time relevance of the data.',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'The most recent trade for this contract. This is only returned if your current plan includes trades.',
              },
            ),
          ),
          open_interest: t.Number({
            format: 'double',
            description: 'The quantity of this contract held at the end of the last trading day.',
          }),
          underlying_asset: t.Object(
            {
              change_to_break_even: t.Number({
                format: 'double',
                description: 'The change in price for the contract to break even.',
              }),
              last_updated: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'The nanosecond timestamp of when this information was updated.',
                }),
              ),
              price: t.Optional(
                t.Number({
                  format: 'double',
                  description:
                    'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                }),
              ),
              ticker: t.String({
                description: "The ticker symbol for the contract's underlying asset.",
              }),
              timeframe: t.Optional(
                t.UnionEnum(['DELAYED', 'REAL-TIME'], {
                  description: 'The time relevance of the data.',
                  default: undefined,
                }),
              ),
              value: t.Optional(
                t.Number({ format: 'double', description: 'The value of the underlying index.' }),
              ),
            },
            {
              description:
                'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
            },
          ),
        },
        { description: 'Contains the requested snapshot data for the specified contract.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  TradesCryptoParams: t.Object({ optionsTicker: t.String() }),
  TradesCryptoQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, example: 10, default: 1000 })),
    sort: t.Optional(t.Literal('timestamp', { example: 'timestamp', default: 'timestamp' })),
  }),
  TradesCryptoResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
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
              'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          id: t.Optional(
            t.String({
              description:
                'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
            }),
          ),
          participant_timestamp: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
            }),
          ),
          price: t.Number({
            format: 'double',
            description: 'The price of the trade in the base currency of the crypto pair.',
          }),
          received_timestamp: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The nanosecond accuracy timestamp of when the tick was received by Massive.',
            }),
          ),
          size: t.Number({
            format: 'double',
            description: 'The size of a trade (also known as volume).',
          }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  TradesOptionsParams: t.Object({ optionsTicker: t.String() }),
  TradesOptionsQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, example: 10, default: 1000 })),
    sort: t.Optional(t.Literal('timestamp', { example: 'timestamp', default: 'timestamp' })),
  }),
  TradesOptionsResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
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
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              },
            ),
          ),
          correction: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The trade correction indicator.',
            }),
          ),
          exchange: t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          id: t.Optional(
            t.String({
              description:
                'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
            }),
          ),
          participant_timestamp: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
            }),
          ),
          price: t.Number({
            format: 'double',
            description:
              'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
          }),
          sequence_number: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
            }),
          ),
          sip_timestamp: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
          }),
          size: t.Number({
            format: 'double',
            description: 'The size of a trade (also known as volume).',
          }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  TradesParams: t.Object({ optionsTicker: t.String() }),
  TradesQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, example: 10, default: 1000 })),
    sort: t.Optional(t.Literal('timestamp', { example: 'timestamp', default: 'timestamp' })),
  }),
  TradesResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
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
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              },
            ),
          ),
          correction: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The trade correction indicator.',
            }),
          ),
          decimal_size: t.String({
            description:
              'The size of the trade including the fractional component. This is represented as a decimal string.',
          }),
          exchange: t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
          id: t.String({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          }),
          participant_timestamp: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
            }),
          ),
          price: t.Number({
            format: 'double',
            description:
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          }),
          sequence_number: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
          }),
          sip_timestamp: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
          }),
          size: t.Number({
            format: 'double',
            description: 'The size of a trade (also known as volume).',
          }),
          tape: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            }),
          ),
          trf_id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID for the Trade Reporting Facility where the trade took place.',
            }),
          ),
          trf_timestamp: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
            }),
          ),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
