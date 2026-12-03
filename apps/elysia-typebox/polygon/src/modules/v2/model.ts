import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  GetGroupedCryptoAggregatesParams: t.Object({ date: t.String() }),
  GetGroupedCryptoAggregatesQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetGroupedCryptoAggregatesResponse200: t.Intersect([
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetGroupedForexAggregatesParams: t.Object({ date: t.String() }),
  GetGroupedForexAggregatesQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetGroupedForexAggregatesResponse200: t.Intersect([
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetGroupedStocksAggregatesParams: t.Object({ date: t.String() }),
  GetGroupedStocksAggregatesQuery: t.Object({
    adjusted: t.Optional(t.Boolean()),
    include_otc: t.Optional(t.Boolean()),
  }),
  GetGroupedStocksAggregatesResponse200: t.Intersect([
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetPreviousCryptoAggregatesParams: t.Object({ indicesTicker: t.String() }),
  GetPreviousCryptoAggregatesQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetPreviousCryptoAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetCryptoAggregatesParams: t.Object({
    indicesTicker: t.String(),
    multiplier: t.Integer({ maximum: 9007199254740991 }),
    timespan: t.UnionEnum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
      default: undefined,
    }),
    from: t.String(),
    to: t.String(),
  }),
  GetCryptoAggregatesQuery: t.Object({
    adjusted: t.Optional(t.Boolean()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetCryptoAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetPreviousForexAggregatesParams: t.Object({ indicesTicker: t.String() }),
  GetPreviousForexAggregatesQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetPreviousForexAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetForexAggregatesParams: t.Object({
    indicesTicker: t.String(),
    multiplier: t.Integer({ maximum: 9007199254740991 }),
    timespan: t.UnionEnum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
      default: undefined,
    }),
    from: t.String(),
    to: t.String(),
  }),
  GetForexAggregatesQuery: t.Object({
    adjusted: t.Optional(t.Boolean()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetForexAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetPreviousIndicesAggregatesParams: t.Object({ indicesTicker: t.String() }),
  GetPreviousIndicesAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetIndicesAggregatesParams: t.Object({
    indicesTicker: t.String(),
    multiplier: t.Integer({ maximum: 9007199254740991 }),
    timespan: t.UnionEnum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
      default: undefined,
    }),
    from: t.String(),
    to: t.String(),
  }),
  GetIndicesAggregatesQuery: t.Object({
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetIndicesAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetPreviousOptionsAggregatesParams: t.Object({ indicesTicker: t.String() }),
  GetPreviousOptionsAggregatesQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetPreviousOptionsAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetOptionsAggregatesParams: t.Object({
    indicesTicker: t.String(),
    multiplier: t.Integer({ maximum: 9007199254740991 }),
    timespan: t.UnionEnum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
      default: undefined,
    }),
    from: t.String(),
    to: t.String(),
  }),
  GetOptionsAggregatesQuery: t.Object({
    adjusted: t.Optional(t.Boolean()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetOptionsAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetPreviousStocksAggregatesParams: t.Object({ indicesTicker: t.String() }),
  GetPreviousStocksAggregatesQuery: t.Object({ adjusted: t.Optional(t.Boolean()) }),
  GetPreviousStocksAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
  ]),
  GetStocksAggregatesParams: t.Object({
    indicesTicker: t.String(),
    multiplier: t.Integer({ maximum: 9007199254740991 }),
    timespan: t.UnionEnum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'], {
      default: undefined,
    }),
    from: t.String(),
    to: t.String(),
  }),
  GetStocksAggregatesQuery: t.Object({
    adjusted: t.Optional(t.Boolean()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetStocksAggregatesResponse200: t.Intersect([
    t.Object({
      ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
    }),
    t.Object({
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
    }),
    t.Object({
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
    }),
    t.Object({
      next_url: t.Optional(
        t.String({
          description: 'If present, this value can be used to fetch the next page of data.',
        }),
      ),
    }),
  ]),
  LastQuoteParams: t.Object({ stocksTicker: t.String() }),
  LastQuoteResponse200: t.Object({
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Optional(
      t.Object({
        P: t.Optional(t.Number({ format: 'double', description: 'The ask price.' })),
        S: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
          }),
        ),
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        X: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        ),
        c: t.Optional(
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
        f: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          }),
        ),
        i: t.Optional(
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
        p: t.Optional(t.Number({ format: 'double', description: 'The bid price.' })),
        q: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
        }),
        s: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
          }),
        ),
        t: t.Integer({
          maximum: 9007199254740991,
          description:
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        }),
        x: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        ),
        y: t.Integer({
          maximum: 9007199254740991,
          description:
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        }),
        z: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          }),
        ),
      }),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  LastTradeOptionsParams: t.Object({ optionsTicker: t.String() }),
  LastTradeOptionsResponse200: t.Object({
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Optional(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Optional(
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
        e: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'The trade correction indicator.' }),
        ),
        f: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          }),
        ),
        i: t.String({
          description:
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
        }),
        p: t.Number({
          format: 'double',
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
        }),
        q: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
        }),
        r: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID for the Trade Reporting Facility where the trade took place.',
          }),
        ),
        s: t.Optional(
          t.Number({
            format: 'double',
            description: 'The size of a trade (also known as volume).',
          }),
        ),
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
        y: t.Integer({
          maximum: 9007199254740991,
          description:
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        }),
        z: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          }),
        ),
      }),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  LastTradeParams: t.Object({ optionsTicker: t.String() }),
  LastTradeResponse200: t.Object({
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Optional(
      t.Object({
        T: t.String({ description: 'The exchange symbol that this item is traded under.' }),
        c: t.Optional(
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
        ds: t.String({
          description:
            'The size of the trade including the fractional component. This is represented as a decimal string.',
        }),
        e: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'The trade correction indicator.' }),
        ),
        f: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          }),
        ),
        i: t.String({
          description:
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
        }),
        p: t.Number({
          format: 'double',
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
        }),
        q: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
        }),
        r: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID for the Trade Reporting Facility where the trade took place.',
          }),
        ),
        s: t.Optional(
          t.Number({
            format: 'double',
            description: 'The size of a trade (also known as volume).',
          }),
        ),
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
        y: t.Integer({
          maximum: 9007199254740991,
          description:
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        }),
        z: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          }),
        ),
      }),
    ),
    status: t.String({ description: "The status of this request's response." }),
  }),
  ListNewsQuery: t.Object({
    ticker: t.Optional(
      t.String({ description: 'The exchange symbol that this item is traded under.' }),
    ),
    published_utc: t.Optional(t.Union([t.Date(), t.Date()])),
    'ticker.gte': t.Optional(
      t.String({ description: 'The exchange symbol that this item is traded under.' }),
    ),
    'ticker.gt': t.Optional(
      t.String({ description: 'The exchange symbol that this item is traded under.' }),
    ),
    'ticker.lte': t.Optional(
      t.String({ description: 'The exchange symbol that this item is traded under.' }),
    ),
    'ticker.lt': t.Optional(
      t.String({ description: 'The exchange symbol that this item is traded under.' }),
    ),
    'published_utc.gte': t.Optional(t.Union([t.Date(), t.Date()])),
    'published_utc.gt': t.Optional(t.Union([t.Date(), t.Date()])),
    'published_utc.lte': t.Optional(t.Union([t.Date(), t.Date()])),
    'published_utc.lt': t.Optional(t.Union([t.Date(), t.Date()])),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.Literal('published_utc', { example: 'published_utc', default: 'published_utc' }),
    ),
  }),
  ListNewsResponse200: t.Object({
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
          amp_url: t.Optional(
            t.String({ description: 'The mobile friendly Accelerated Mobile Page (AMP) URL.' }),
          ),
          article_url: t.String({ description: 'A link to the news article.' }),
          author: t.String({ description: "The article's author." }),
          description: t.Optional(t.String({ description: 'A description of the article.' })),
          id: t.String({ description: 'Unique identifier for the article.' }),
          image_url: t.Optional(t.String({ description: "The article's image URL." })),
          insights: t.Optional(
            t.Array(
              t.Object({
                sentiment: t.UnionEnum(['positive', 'neutral', 'negative'], {
                  description: 'The sentiment of the insight.',
                  default: undefined,
                }),
                sentiment_reasoning: t.String({
                  description: 'The reasoning behind the sentiment.',
                }),
                ticker: t.String({ description: 'The ticker symbol associated with the insight.' }),
              }),
              { description: 'The insights related to the article.' },
            ),
          ),
          keywords: t.Optional(
            t.Array(t.String(), {
              description:
                'The keywords associated with the article (which will vary depending on\nthe publishing source).',
            }),
          ),
          published_utc: t.Date({
            description:
              'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
          }),
          publisher: t.Object(
            {
              favicon_url: t.Optional(
                t.String({ description: "The publisher's homepage favicon URL." }),
              ),
              homepage_url: t.String({ description: "The publisher's homepage URL." }),
              logo_url: t.String({ description: "The publisher's logo URL." }),
              name: t.String({ description: "The publisher's name." }),
            },
            {
              description:
                "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
            },
          ),
          tickers: t.Array(
            t.String({ description: 'The exchange symbol that this item is traded under.' }),
            { description: 'The ticker symbols associated with the article.' },
          ),
          title: t.String({ description: 'The title of the news article.' }),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
  GetCryptoSnapshotTickersQuery: t.Object({ tickers: t.Optional(t.Array(t.String())) }),
  GetCryptoSnapshotTickersResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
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
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
                v: t.Number({
                  format: 'double',
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
              },
              { description: "The previous day's bar for this ticker." },
            ),
            ticker: t.String({
              description: 'The exchange symbol that this item is traded under.',
            }),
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
    }),
  ]),
  GetCryptoSnapshotTickerParams: t.Object({ ticker: t.String() }),
  GetCryptoSnapshotTickerResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({ request_id: t.String({ description: 'A request id assigned by the server.' }) }),
    t.Object({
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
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
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
                v: t.Number({
                  format: 'double',
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
              },
              { description: "The previous day's bar for this ticker." },
            ),
            ticker: t.String({
              description: 'The exchange symbol that this item is traded under.',
            }),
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
    }),
  ]),
  DeprecatedGetCryptoSnapshotTickerBookParams: t.Object({ ticker: t.String() }),
  DeprecatedGetCryptoSnapshotTickerBookResponse200: t.Intersect([
    t.String({ description: "The status of this request's response." }),
    t.Object({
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
            description:
              'The difference between the best bid and the best ask price across exchanges.',
          }),
          ticker: t.String({ description: 'The exchange symbol that this item is traded under.' }),
          updated: t.Integer({
            maximum: 9007199254740991,
            description: 'The last updated timestamp.',
          }),
        }),
      ),
    }),
  ]),
  GetCryptoSnapshotDirectionParams: t.Object({
    direction: t.UnionEnum(['gainers', 'losers'], { default: undefined }),
  }),
  GetCryptoSnapshotDirectionResponse200: t.Intersect([
    t.String({ description: "The status of this request's response." }),
    t.Object({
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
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
                  description:
                    'The Unix millisecond timestamp for the start of the aggregate window.',
                }),
                v: t.Number({
                  format: 'double',
                  description: 'The trading volume of the symbol in the given time period.',
                }),
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
              },
              { description: "The previous day's bar for this ticker." },
            ),
            ticker: t.String({
              description: 'The exchange symbol that this item is traded under.',
            }),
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
    }),
  ]),
  GetForexSnapshotTickersQuery: t.Object({ tickers: t.Optional(t.Array(t.String())) }),
  GetForexSnapshotTickersResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
              },
              {
                description:
                  "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              },
            ),
            ticker: t.String({
              description: 'The exchange symbol that this item is traded under.',
            }),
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
    }),
  ]),
  GetForexSnapshotTickerParams: t.Object({ ticker: t.String() }),
  GetForexSnapshotTickerResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({ request_id: t.String({ description: 'A request id assigned by the server.' }) }),
    t.Object({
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
              },
              {
                description:
                  "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              },
            ),
            ticker: t.String({
              description: 'The exchange symbol that this item is traded under.',
            }),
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
    }),
  ]),
  GetForexSnapshotDirectionParams: t.Object({
    direction: t.UnionEnum(['gainers', 'losers'], { default: undefined }),
  }),
  GetForexSnapshotDirectionResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({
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
                vw: t.Number({
                  format: 'double',
                  description: 'The volume weighted average price.',
                }),
              },
              {
                description:
                  "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              },
            ),
            ticker: t.String({
              description: 'The exchange symbol that this item is traded under.',
            }),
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
    }),
  ]),
  GetStocksSnapshotTickersQuery: t.Object({
    tickers: t.Optional(t.Array(t.String())),
    include_otc: t.Optional(t.Boolean()),
  }),
  GetStocksSnapshotTickersResponse200: t.Intersect([
    t.Object({
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The total number of results for this request.',
        }),
      ),
      status: t.String({ description: "The status of this request's response." }),
    }),
    t.Object({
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
                      description:
                        'The volume including fractional shares, respresented as a string.',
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
                  av: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The accumulated volume.',
                  }),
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
                      description:
                        'The volume including fractional shares, respresented as a string.',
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
    }),
  ]),
  GetStocksSnapshotTickerParams: t.Object({ stocksTicker: t.String() }),
  GetStocksSnapshotTickerResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({ request_id: t.String({ description: 'A request id assigned by the server.' }) }),
    t.Object({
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
                      description:
                        'The volume including fractional shares, respresented as a string.',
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
                  av: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The accumulated volume.',
                  }),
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
                      description:
                        'The volume including fractional shares, respresented as a string.',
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
    }),
  ]),
  GetStocksSnapshotDirectionParams: t.Object({
    direction: t.UnionEnum(['gainers', 'losers'], { default: undefined }),
  }),
  GetStocksSnapshotDirectionQuery: t.Object({ include_otc: t.Optional(t.Boolean()) }),
  GetStocksSnapshotDirectionResponse200: t.Intersect([
    t.Object({ status: t.String({ description: "The status of this request's response." }) }),
    t.Object({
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
                      description:
                        'The volume including fractional shares, respresented as a string.',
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
                  av: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The accumulated volume.',
                  }),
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
                      description:
                        'The volume including fractional shares, respresented as a string.',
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
                  vw: t.Number({
                    format: 'double',
                    description: 'The volume weighted average price.',
                  }),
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
    }),
  ]),
  DeprecatedGetHistoricStocksQuotesParams: t.Object({ ticker: t.String(), date: t.Date() }),
  DeprecatedGetHistoricStocksQuotesQuery: t.Object({
    timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timestampLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reverse: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeprecatedGetHistoricStocksQuotesResponse200: t.Intersect([
    t.Object({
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
    }),
    t.Object({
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
              c: t.Array(
                t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
                {
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                },
              ),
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
    }),
  ]),
  DeprecatedGetHistoricStocksTradesParams: t.Object({ ticker: t.String(), date: t.Date() }),
  DeprecatedGetHistoricStocksTradesQuery: t.Object({
    timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timestampLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reverse: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeprecatedGetHistoricStocksTradesResponse200: t.Intersect([
    t.Object({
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
    }),
    t.Object({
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
              c: t.Array(
                t.Integer({ maximum: 9007199254740991, description: 'The condition code.' }),
                {
                  description:
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                },
              ),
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
                description:
                  'The ID for the Trade Reporting Facility where the trade took place.\n',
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
    }),
  ]),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
