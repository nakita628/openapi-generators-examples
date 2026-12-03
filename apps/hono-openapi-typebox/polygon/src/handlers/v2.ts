import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const v2Handler = new Hono()
  .get(
    '/v2/aggs/grouped/locale/global/market/crypto/:date',
    describeRoute({
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire cryptocurrency markets.\n',
      operationId: 'GetGroupedCryptoAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 3,
                request_id: { description: 'A request id assigned by the server.', type: 'string' },
                results: [
                  {
                    T: 'X:ARDRUSD',
                    c: 0.0550762,
                    h: 0.0550762,
                    l: 0.0550762,
                    n: 18388,
                    o: 0.0550762,
                    t: 1580676480000,
                    v: 2,
                    vw: 0.0551,
                  },
                  {
                    T: 'X:NGCUSD',
                    c: 0.0272983,
                    h: 0.0273733,
                    l: 0.0272983,
                    n: 18,
                    o: 0.0273733,
                    t: 1580674080000,
                    v: 4734,
                    vw: 0.0273,
                  },
                  {
                    T: 'X:ZSCUSD',
                    c: 0.00028531,
                    h: 0.00028531,
                    l: 0.00028531,
                    n: 151,
                    o: 0.00028531,
                    t: 1580671080000,
                    v: 390,
                    vw: 0.0003,
                  },
                ],
                resultsCount: 3,
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the end of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,n,o,t,v,vw\nX:ARDRUSD,0.0550762,0.0550762,0.0550762,18388,0.0550762,1580676480000,2,0.0551\nX:NGCUSD,0.0272983,0.0273733,0.0272983,18,0.0273733,1580674080000,4734,0.0273\nX:ZSCUSD,0.00028531,0.00028531,0.00028531,151,0.00028531,1580671080000,390,0.0003\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The previous day OHLC for the ticker.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Grouped Daily (Bars)',
      tags: ['crypto:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ date: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/grouped/locale/global/market/fx/:date',
    describeRoute({
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire forex markets.\n',
      operationId: 'GetGroupedForexAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 3,
                request_id: { description: 'A request id assigned by the server.', type: 'string' },
                results: [
                  {
                    T: 'C:ILSCHF',
                    c: 0.2704,
                    h: 0.2706,
                    l: 0.2693,
                    n: 689,
                    o: 0.2698,
                    t: 1602719999999,
                    v: 689,
                    vw: 0.2702,
                  },
                  {
                    T: 'C:GBPCAD',
                    c: 1.71103,
                    h: 1.71642,
                    l: 1.69064,
                    n: 407324,
                    o: 1.69955,
                    t: 1602719999999,
                    v: 407324,
                    vw: 1.7062,
                  },
                  {
                    T: 'C:DKKAUD',
                    c: 0.2214,
                    h: 0.2214,
                    l: 0.2195,
                    n: 10639,
                    o: 0.22,
                    t: 1602719999999,
                    v: 10639,
                    vw: 0.2202,
                  },
                ],
                resultsCount: 3,
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the end of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,n,o,t,v,vw\nC:ILSCHF,0.2704,0.2706,0.2693,689,0.2698,1602719999999,689,0.2702\nC:GBPCAD,1.71103,1.71642,1.69064,407324,1.69955,1602719999999,407324,1.7062\nC:DKKAUD,0.2214,0.2214,0.2195,10639,0.22,1602719999999,10639,0.2202\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Previous day OHLC for ticker',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Grouped Daily (Bars)',
      tags: ['fx:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ date: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/grouped/locale/us/market/stocks/:date',
    describeRoute({
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire stocks/equities markets.\n',
      operationId: 'GetGroupedStocksAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 3,
                request_id: { description: 'A request id assigned by the server.', type: 'string' },
                results: [
                  {
                    T: 'KIMpL',
                    c: 25.9102,
                    h: 26.25,
                    l: 25.91,
                    n: 74,
                    o: 26.07,
                    t: 1602705600000,
                    v: 4369,
                    vw: 26.0407,
                  },
                  {
                    T: 'TANH',
                    c: 23.4,
                    h: 24.763,
                    l: 22.65,
                    n: 1096,
                    o: 24.5,
                    t: 1602705600000,
                    v: 25933.6,
                    vw: 23.493,
                  },
                  {
                    T: 'VSAT',
                    c: 34.24,
                    h: 35.47,
                    l: 34.21,
                    n: 4966,
                    o: 34.9,
                    t: 1602705600000,
                    v: 312583,
                    vw: 34.4736,
                  },
                ],
                resultsCount: 3,
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            otc: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                              }),
                            ),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the end of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,n,o,t,v,vw\nKIMpL,25.9102,26.25,25.91,74,26.07,1602705600000,4369,26.0407\nTANH,23.4,24.763,22.65,1096,24.5,1602705600000,25933.6,23.493\nVSAT,34.24,35.47,34.21,4966,34.9,1602705600000,312583,34.4736\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Previous day OHLC for ticker',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Grouped Daily (Bars)',
      tags: ['stocks:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ date: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_otc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:cryptoTicker/prev',
    describeRoute({
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified cryptocurrency pair.\n",
      operationId: 'GetPreviousCryptoAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 1,
                request_id: 'b2170df985474b6d21a6eeccfb6bee67',
                results: [
                  {
                    T: 'X:BTCUSD',
                    c: 16035.9,
                    h: 16180,
                    l: 15639.2,
                    o: 15937.1,
                    t: 1605416400000,
                    v: 95045.16897951,
                    vw: 15954.2111,
                  },
                ],
                resultsCount: 1,
                status: 'OK',
                ticker: 'X:BTCUSD',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the end of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,o,t,v,vw\nX:BTCUSD,16035.9,16180,15639.2,15937.1,1605416400000,95045.16897951,15954.2111\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The previous day OHLC for a ticker.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Previous Close',
      tags: ['crypto:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cryptoTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:cryptoTicker/range/:multiplier/:timespan/:from/:to',
    describeRoute({
      description:
        'Get aggregate bars for a cryptocurrency pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      operationId: 'GetCryptoAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 2,
                request_id: '0cf72b6da685bcd386548ffe2895904a',
                results: [
                  {
                    c: 10094.75,
                    h: 10429.26,
                    l: 9490,
                    n: 1,
                    o: 9557.9,
                    t: 1590984000000,
                    v: 303067.6562332156,
                    vw: 9874.5529,
                  },
                  {
                    c: 9492.62,
                    h: 10222.72,
                    l: 9135.68,
                    n: 1,
                    o: 10096.87,
                    t: 1591070400000,
                    v: 323339.6922892879,
                    vw: 9729.5701,
                  },
                ],
                resultsCount: 2,
                status: 'OK',
                ticker: 'X:BTCUSD',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'c,h,l,n,o,t,v,vw\n10094.75,10429.26,9490,1,9557.9,1590984000000,303067.6562332156,9874.5529\n9492.62,10222.72,9135.68,1,10096.87,1591070400000,323339.6922892879,9729.5701\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Cryptocurrency Aggregates.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Aggregates (Bars)',
      tags: ['crypto:aggregates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          cryptoTicker: Type.String(),
          multiplier: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          timespan: Type.Union([
            Type.Literal('second'),
            Type.Literal('minute'),
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
            Type.Literal('quarter'),
            Type.Literal('year'),
          ]),
          from: Type.String(),
          to: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:forexTicker/prev',
    describeRoute({
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified forex pair.\n",
      operationId: 'GetPreviousForexAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 1,
                request_id: '08ec061fb85115678d68452c0a609cb7',
                results: [
                  {
                    T: 'C:EURUSD',
                    c: 1.06206,
                    h: 1.0631,
                    l: 1.0505,
                    n: 180300,
                    o: 1.05252,
                    t: 1651708799999,
                    v: 180300,
                    vw: 1.055,
                  },
                ],
                resultsCount: 1,
                status: 'OK',
                ticker: 'C:EURUSD',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,n,o,t,v,vw\nC:EURUSD,1.06206,1.0631,1.0505,180300,1.05252,1651708799999,180300,1.055\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The previous day OHLC for the ticker.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Previous Close',
      tags: ['fx:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ forexTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:forexTicker/range/:multiplier/:timespan/:from/:to',
    describeRoute({
      description:
        'Get aggregate bars for a forex pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      operationId: 'GetForexAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 1,
                request_id: '79c061995d8b627b736170bc9653f15d',
                results: [
                  {
                    c: 1.17721,
                    h: 1.18305,
                    l: 1.1756,
                    n: 125329,
                    o: 1.17921,
                    t: 1626912000000,
                    v: 125329,
                    vw: 1.1789,
                  },
                ],
                resultsCount: 1,
                status: 'OK',
                ticker: 'C:EURUSD',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'c,h,l,n,o,t,v,vw\n1.17721,1.18305,1.1756,125329,1.17921,1626912000000,125329,1.1789\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Forex Aggregates.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Aggregates (Bars)',
      tags: ['fx:aggregates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          forexTicker: Type.String(),
          multiplier: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          timespan: Type.Union([
            Type.Literal('second'),
            Type.Literal('minute'),
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
            Type.Literal('quarter'),
            Type.Literal('year'),
          ]),
          from: Type.String(),
          to: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:indicesTicker/prev',
    describeRoute({
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified index.\n",
      operationId: 'GetPreviousIndicesAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                queryCount: 1,
                request_id: 'b2170df985474b6d21a6eeccfb6bee67',
                results: [
                  {
                    T: 'I:NDX',
                    c: 15070.14948566977,
                    h: 15127.4195807999,
                    l: 14946.7243781848,
                    o: 15036.48391066877,
                    t: 1687291200000,
                  },
                ],
                resultsCount: 1,
                status: 'OK',
                ticker: 'I:NDX',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close value for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest value for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest value for the symbol in the given time period.',
                            }),
                            o: Type.Number({
                              description:
                                'The open value for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,o,t,v,vw\nI:NDX,15036.48391066877,15070.14948566977,15127.4195807999,14946.7243781848,1687291200000\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The previous day OHLC for a index.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Previous Close',
      tags: ['indices:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ indicesTicker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    describeRoute({
      description:
        'Get aggregate bars for an index over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      operationId: 'GetIndicesAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                queryCount: 2,
                request_id: '0cf72b6da685bcd386548ffe2895904a',
                results: [
                  {
                    c: 11995.88235998666,
                    h: 12340.44936267155,
                    l: 11970.34221717375,
                    o: 12230.83658266843,
                    t: 1678341600000,
                  },
                  {
                    c: 11830.28178808306,
                    h: 12069.62262033557,
                    l: 11789.85923449393,
                    o: 12001.69552583921,
                    t: 1678428000000,
                  },
                ],
                status: 'OK',
                ticker: 'I:NDX',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            c: Type.Number({
                              description:
                                'The close value for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest value for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest value for the symbol in the given time period.',
                            }),
                            o: Type.Number({
                              description:
                                'The open value for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'c,h,l,n,o,t\n11995.88235998666,12340.44936267155,11970.34221717375,12230.83658266843,1678341600000\n11830.28178808306,12069.62262033557,11789.85923449393,12001.69552583921,1678341600000\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Index Aggregates.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Aggregates (Bars)',
      tags: ['indices:aggregates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indicesTicker: Type.String(),
          multiplier: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          timespan: Type.Union([
            Type.Literal('second'),
            Type.Literal('minute'),
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
            Type.Literal('quarter'),
            Type.Literal('year'),
          ]),
          from: Type.String(),
          to: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:optionsTicker/prev',
    describeRoute({
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified option contract.\n",
      operationId: 'GetPreviousOptionsAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 1,
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    T: 'O:TSLA210903C00700000',
                    c: 115.97,
                    h: 117.59,
                    l: 114.13,
                    n: 2,
                    o: 115.55,
                    t: 1605042000000,
                    v: 131704427,
                    vw: 116.3058,
                  },
                ],
                resultsCount: 1,
                status: 'OK',
                ticker: 'O:TSLA210903C00700000',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,n,o,t,v,vw\nO:TSLA210903C00700000,115.97,117.59,114.13,2,115.55,1605042000000,131704427.0,116.3058\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The previous day OHLC for the options contract.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Previous Close',
      tags: ['options:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ optionsTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:optionsTicker/range/:multiplier/:timespan/:from/:to',
    describeRoute({
      description:
        'Get aggregate bars for an option contract over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      operationId: 'GetOptionsAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                count: 2,
                queryCount: 2,
                request_id: '5585acde-5085-42d6-95b2-2e388a28370a',
                results: [
                  { c: 26.2, h: 26.2, l: 26.2, n: 1, o: 26.2, t: 1632369600000, v: 2, vw: 26.2 },
                  { c: 28.3, h: 28.3, l: 28.3, n: 1, o: 28.3, t: 1632456000000, v: 2, vw: 28.3 },
                ],
                resultsCount: 2,
                status: 'OK',
                ticker: 'O:RDFN211119C00025000',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'c,h,l,n,o,t,v,vw\n26.2,26.2,26.2,1,26.2,1632369600000,2,26.2\n28.3,28.3,28.3,1,28.3,1632456000000,2,28.3\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Options Aggregates.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Aggregates (Bars)',
      tags: ['options:aggregates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          optionsTicker: Type.String(),
          multiplier: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          timespan: Type.Union([
            Type.Literal('second'),
            Type.Literal('minute'),
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
            Type.Literal('quarter'),
            Type.Literal('year'),
          ]),
          from: Type.String(),
          to: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:stocksTicker/prev',
    describeRoute({
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified stock ticker.\n",
      operationId: 'GetPreviousStocksAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                queryCount: 1,
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    T: 'AAPL',
                    c: 115.97,
                    h: 117.59,
                    l: 114.13,
                    o: 115.55,
                    t: 1605042000000,
                    v: 131704427,
                    vw: 116.3058,
                  },
                ],
                resultsCount: 1,
                status: 'OK',
                ticker: 'AAPL',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            T: Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
                            }),
                            t: Type.Integer({
                              description:
                                'The Unix millisecond timestamp for the start of the aggregate window.',
                            }),
                            v: Type.Number({
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,h,l,o,t,v,vw\nAAPL,115.97,117.59,114.13,115.55,1605042000000,131704427.0,116.3058\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The previous day OHLC for the ticker.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Previous Close',
      tags: ['stocks:aggregates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stocksTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:stocksTicker/range/:multiplier/:timespan/:from/:to',
    describeRoute({
      description:
        'Get aggregate bars for a stock over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
      operationId: 'GetStocksAggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                adjusted: true,
                next_url:
                  'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/day/1578114000000/2020-01-10?cursor=bGltaXQ9MiZzb3J0PWFzYw',
                queryCount: 2,
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    c: 75.0875,
                    h: 75.15,
                    l: 73.7975,
                    n: 1,
                    o: 74.06,
                    t: 1577941200000,
                    v: 135647456,
                    vw: 74.6099,
                  },
                  {
                    c: 74.3575,
                    h: 75.145,
                    l: 74.125,
                    n: 1,
                    o: 74.2875,
                    t: 1578027600000,
                    v: 146535512,
                    vw: 74.7026,
                  },
                ],
                resultsCount: 2,
                status: 'OK',
                ticker: 'AAPL',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ticker: Type.String({
                        description: 'The exchange symbol that this item is traded under.',
                      }),
                    }),
                    Type.Object({
                      adjusted: Type.Boolean({
                        description: 'Whether or not this response was adjusted for splits.',
                      }),
                      queryCount: Type.Integer({
                        description:
                          'The number of aggregates (minute or day) used to generate the response.',
                      }),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      resultsCount: Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            c: Type.Number({
                              description:
                                'The close price for the symbol in the given time period.',
                            }),
                            h: Type.Number({
                              description:
                                'The highest price for the symbol in the given time period.',
                            }),
                            l: Type.Number({
                              description:
                                'The lowest price for the symbol in the given time period.',
                            }),
                            n: Type.Optional(
                              Type.Integer({
                                description: 'The number of transactions in the aggregate window.',
                              }),
                            ),
                            o: Type.Number({
                              description:
                                'The open price for the symbol in the given time period.',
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
                              description:
                                'The trading volume of the symbol in the given time period.',
                            }),
                            vw: Type.Optional(
                              Type.Number({ description: 'The volume weighted average price.' }),
                            ),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                    }),
                    Type.Object({
                      next_url: Type.Optional(
                        Type.String({
                          description:
                            'If present, this value can be used to fetch the next page of data.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'c,h,l,n,o,t,v,vw\n75.0875,75.15,73.7975,1,74.06,1577941200000,135647456.0,74.6099\n74.3575,75.145,74.125,1,74.2875,1578027600000,146535512.0,74.7026\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Stock Aggregates.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Aggregates (Bars)',
      tags: ['stocks:aggregates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stocksTicker: Type.String(),
          multiplier: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          timespan: Type.Union([
            Type.Literal('second'),
            Type.Literal('minute'),
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
            Type.Literal('quarter'),
            Type.Literal('year'),
          ]),
          from: Type.String(),
          to: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adjusted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/last/nbbo/:stocksTicker',
    describeRoute({
      description: 'Get the most recent NBBO (Quote) tick for a given stock.',
      operationId: 'LastQuote',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'b84e24636301f19f88e0dfbf9a45ed5c',
                results: {
                  P: 127.98,
                  S: 7,
                  T: 'AAPL',
                  X: 19,
                  p: 127.96,
                  q: 83480742,
                  s: 1,
                  t: 1617827221349730300,
                  x: 11,
                  y: 1617827221349366000,
                  z: 3,
                },
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Optional(
                      Type.Object({
                        P: Type.Optional(Type.Number({ description: 'The ask price.' })),
                        S: Type.Optional(
                          Type.Integer({
                            description:
                              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                          }),
                        ),
                        T: Type.String({
                          description: 'The exchange symbol that this item is traded under.',
                        }),
                        X: Type.Optional(
                          Type.Integer({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                        ),
                        c: Type.Optional(
                          Type.Array(Type.Integer({ description: 'The condition code.' }), {
                            description:
                              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                          }),
                        ),
                        f: Type.Optional(
                          Type.Integer({
                            description:
                              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                          }),
                        ),
                        i: Type.Optional(
                          Type.Array(Type.Integer({ description: 'The indicator code.' }), {
                            description:
                              'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
                          }),
                        ),
                        p: Type.Optional(Type.Number({ description: 'The bid price.' })),
                        q: Type.Integer({
                          description:
                            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                        }),
                        s: Type.Optional(
                          Type.Integer({
                            description:
                              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                          }),
                        ),
                        t: Type.Integer({
                          description:
                            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                        }),
                        x: Type.Optional(
                          Type.Integer({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                        ),
                        y: Type.Integer({
                          description:
                            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                        }),
                        z: Type.Optional(
                          Type.Integer({
                            description:
                              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                          }),
                        ),
                      }),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'P,S,T,X,p,q,s,t,x,y,z\n127.98,7,AAPL,19,127.96,83480742,1,1617827221349730300,11,1617827221349366000,3\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The last NBBO tick for this stock.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
        '404': { description: 'The specified resource was not found' },
      },
      summary: 'Last Quote',
      tags: ['stocks:last:quote'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stocksTicker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/last/trade/:optionsTicker',
    describeRoute({
      description: 'Get the most recent trade for a given options contract.',
      operationId: 'LastTradeOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'f05562305bd26ced64b98ed68b3c5d96',
                results: {
                  T: 'O:TSLA210903C00700000',
                  c: [227],
                  f: 1617901342969796400,
                  i: '',
                  p: 115.55,
                  q: 1325541950,
                  r: 202,
                  s: 25,
                  t: 1617901342969834000,
                  x: 312,
                  y: 1617901342969834000,
                },
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Optional(
                      Type.Object({
                        T: Type.String({
                          description: 'The exchange symbol that this item is traded under.',
                        }),
                        c: Type.Optional(
                          Type.Array(Type.Integer({ description: 'The condition code.' }), {
                            description:
                              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                          }),
                        ),
                        e: Type.Optional(
                          Type.Integer({ description: 'The trade correction indicator.' }),
                        ),
                        f: Type.Optional(
                          Type.Integer({
                            description:
                              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                          }),
                        ),
                        i: Type.String({
                          description:
                            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                        }),
                        p: Type.Number({
                          description:
                            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                        }),
                        q: Type.Integer({
                          description:
                            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                        }),
                        r: Type.Optional(
                          Type.Integer({
                            description:
                              'The ID for the Trade Reporting Facility where the trade took place.',
                          }),
                        ),
                        s: Type.Optional(
                          Type.Number({
                            description: 'The size of a trade (also known as volume).',
                          }),
                        ),
                        t: Type.Integer({
                          description:
                            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                        }),
                        x: Type.Integer({
                          description:
                            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        }),
                        y: Type.Integer({
                          description:
                            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                        }),
                        z: Type.Optional(
                          Type.Integer({
                            description:
                              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                          }),
                        ),
                      }),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,f,i,p,q,r,s,t,x\nO:TSLA210903C00700000,227,1617901342969796400,,115.55,1325541950,202,25,1617901342969834000,312\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The last trade for this options contract.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
        '404': { description: 'The specified resource was not found' },
      },
      summary: 'Last Trade',
      tags: ['options:last:trade'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ optionsTicker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/last/trade/:stocksTicker',
    describeRoute({
      description: 'Get the most recent trade for a given stock.',
      operationId: 'LastTrade',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'f05562305bd26ced64b98ed68b3c5d96',
                results: {
                  T: 'AAPL',
                  c: [37],
                  ds: '25.0',
                  f: 1617901342969796400,
                  i: '118749',
                  p: 129.8473,
                  q: 3135876,
                  r: 202,
                  s: 25,
                  t: 1617901342969834000,
                  x: 4,
                  y: 1617901342968000000,
                  z: 3,
                },
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Optional(
                      Type.Object({
                        T: Type.String({
                          description: 'The exchange symbol that this item is traded under.',
                        }),
                        c: Type.Optional(
                          Type.Array(Type.Integer({ description: 'The condition code.' }), {
                            description:
                              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                          }),
                        ),
                        ds: Type.String({
                          description:
                            'The size of the trade including the fractional component. This is represented as a decimal string.',
                        }),
                        e: Type.Optional(
                          Type.Integer({ description: 'The trade correction indicator.' }),
                        ),
                        f: Type.Optional(
                          Type.Integer({
                            description:
                              'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                          }),
                        ),
                        i: Type.String({
                          description:
                            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                        }),
                        p: Type.Number({
                          description:
                            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                        }),
                        q: Type.Integer({
                          description:
                            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                        }),
                        r: Type.Optional(
                          Type.Integer({
                            description:
                              'The ID for the Trade Reporting Facility where the trade took place.',
                          }),
                        ),
                        s: Type.Optional(
                          Type.Number({
                            description: 'The size of a trade (also known as volume).',
                          }),
                        ),
                        t: Type.Integer({
                          description:
                            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                        }),
                        x: Type.Integer({
                          description:
                            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        }),
                        y: Type.Integer({
                          description:
                            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                        }),
                        z: Type.Optional(
                          Type.Integer({
                            description:
                              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                          }),
                        ),
                      }),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'T,c,f,i,p,q,r,s,t,x,y,z,ds\nAAPL,37,1617901342969796400,118749,129.8473,3135876,202,25,1617901342969834000,4,1617901342968000000,3,25.0\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The last trade for this stock.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
        '404': { description: 'The specified resource was not found' },
      },
      summary: 'Last Trade',
      tags: ['stocks:last:trade'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stocksTicker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reference/news',
    describeRoute({
      description:
        'Get the most recent news articles relating to a stock ticker symbol, including a summary of the article and a link to the original source.',
      operationId: 'ListNews',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                next_url:
                  'https://api.polygon.io:443/v2/reference/news?cursor=eyJsaW1pdCI6MSwic29ydCI6InB1Ymxpc2hlZF91dGMiLCJvcmRlciI6ImFzY2VuZGluZyIsInRpY2tlciI6e30sInB1Ymxpc2hlZF91dGMiOnsiZ3RlIjoiMjAyMS0wNC0yNiJ9LCJzZWFyY2hfYWZ0ZXIiOlsxNjE5NDA0Mzk3MDAwLG51bGxdfQ',
                request_id: '831afdb0b8078549fed053476984947a',
                results: [
                  {
                    amp_url:
                      'https://m.uk.investing.com/news/stock-market-news/markets-are-underestimating-fed-cuts-ubs-3559968?ampMode=1',
                    article_url:
                      'https://uk.investing.com/news/stock-market-news/markets-are-underestimating-fed-cuts-ubs-3559968',
                    author: 'Sam Boughedda',
                    description:
                      'UBS analysts warn that markets are underestimating the extent of future interest rate cuts by the Federal Reserve, as the weakening economy is likely to justify more cuts than currently anticipated.',
                    id: '8ec638777ca03b553ae516761c2a22ba2fdd2f37befae3ab6fdab74e9e5193eb',
                    image_url: 'https://i-invdn-com.investing.com/news/LYNXNPEC4I0AL_L.jpg',
                    insights: [
                      {
                        sentiment: 'positive',
                        sentiment_reasoning:
                          'UBS analysts are providing a bullish outlook on the extent of future Federal Reserve rate cuts, suggesting that markets are underestimating the number of cuts that will occur.',
                        ticker: 'UBS',
                      },
                    ],
                    keywords: ['Federal Reserve', 'interest rates', 'economic data'],
                    published_utc: '2024-06-24T18:33:53Z',
                    publisher: {
                      favicon_url:
                        'https://s3.polygon.io/public/assets/news/favicons/investing.ico',
                      homepage_url: 'https://www.investing.com/',
                      logo_url: 'https://s3.polygon.io/public/assets/news/logos/investing.png',
                      name: 'Investing.com',
                    },
                    tickers: ['UBS'],
                    title:
                      'Markets are underestimating Fed cuts: UBS By Investing.com - Investing.com UK',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                    ),
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          amp_url: Type.Optional(
                            Type.String({
                              description: 'The mobile friendly Accelerated Mobile Page (AMP) URL.',
                            }),
                          ),
                          article_url: Type.String({ description: 'A link to the news article.' }),
                          author: Type.String({ description: "The article's author." }),
                          description: Type.Optional(
                            Type.String({ description: 'A description of the article.' }),
                          ),
                          id: Type.String({ description: 'Unique identifier for the article.' }),
                          image_url: Type.Optional(
                            Type.String({ description: "The article's image URL." }),
                          ),
                          insights: Type.Optional(
                            Type.Array(
                              Type.Object({
                                sentiment: Type.Union(
                                  [
                                    Type.Literal('positive'),
                                    Type.Literal('neutral'),
                                    Type.Literal('negative'),
                                  ],
                                  { description: 'The sentiment of the insight.' },
                                ),
                                sentiment_reasoning: Type.String({
                                  description: 'The reasoning behind the sentiment.',
                                }),
                                ticker: Type.String({
                                  description: 'The ticker symbol associated with the insight.',
                                }),
                              }),
                              { description: 'The insights related to the article.' },
                            ),
                          ),
                          keywords: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The keywords associated with the article (which will vary depending on\nthe publishing source).',
                            }),
                          ),
                          published_utc: Type.String({
                            format: 'date-time',
                            description:
                              'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
                          }),
                          publisher: Type.Object(
                            {
                              favicon_url: Type.Optional(
                                Type.String({
                                  description: "The publisher's homepage favicon URL.",
                                }),
                              ),
                              homepage_url: Type.String({
                                description: "The publisher's homepage URL.",
                              }),
                              logo_url: Type.String({ description: "The publisher's logo URL." }),
                              name: Type.String({ description: "The publisher's name." }),
                            },
                            {
                              description:
                                "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
                            },
                          ),
                          tickers: Type.Array(
                            Type.String({
                              description: 'The exchange symbol that this item is traded under.',
                            }),
                            { description: 'The ticker symbols associated with the article.' },
                          ),
                          title: Type.String({ description: 'The title of the news article.' }),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'id,publisher_name,publisher_homepage_url,publisher_logo_url,publisher_favicon_url,title,author,published_utc,article_url,ticker,amp_url,image_url,description,keywords,sentiment,sentiment_reasoning\n8ec638777ca03b553ae516761c2a22ba2fdd2f37befae3ab6fdab74e9e5193eb,Investing.com,https://www.investing.com/,https://s3.polygon.io/public/assets/news/logos/investing.png,https://s3.polygon.io/public/assets/news/favicons/investing.ico,Markets are underestimating Fed cuts: UBS By Investing.com - Investing.com UK,Sam Boughedda,1719254033000000000,https://uk.investing.com/news/stock-market-news/markets-are-underestimating-fed-cuts-ubs-3559968,UBS,https://m.uk.investing.com/news/stock-market-news/markets-are-underestimating-fed-cuts-ubs-3559968?ampMode=1,https://i-invdn-com.investing.com/news/LYNXNPEC4I0AL_L.jpg,"UBS analysts warn that markets are underestimating the extent of future interest rate cuts by the Federal Reserve, as the weakening economy is likely to justify more cuts than currently anticipated.","Federal Reserve,interest rates,economic data",positive,"UBS analysts are providing a bullish outlook on the extent of future Federal Reserve rate cuts, suggesting that markets are underestimating the number of cuts that will occur."\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'An array of news articles.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
        '404': { description: 'The specified resource was not found' },
      },
      summary: 'Ticker News',
      tags: ['reference:news'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ticker: Type.Optional(
            Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          ),
          published_utc: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
          ),
          'ticker.gte': Type.Optional(
            Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          ),
          'ticker.gt': Type.Optional(
            Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          ),
          'ticker.lte': Type.Optional(
            Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          ),
          'ticker.lt': Type.Optional(
            Type.String({ description: 'The exchange symbol that this item is traded under.' }),
          ),
          'published_utc.gte': Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
          ),
          'published_utc.gt': Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
          ),
          'published_utc.lte': Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
          ),
          'published_utc.lt': Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'desc',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Literal('published_utc', {
              examples: ['published_utc'],
              default: 'published_utc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers',
    describeRoute({
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded cryptocurrency symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetCryptoSnapshotTickers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                status: 'OK',
                tickers: [
                  {
                    day: {
                      c: 0.296,
                      h: 0.59714,
                      l: 0.23706,
                      o: 0.28,
                      v: 4097699.5691991993,
                      vw: 0,
                    },
                    lastTrade: { c: [1], i: 413131, p: 0.293, s: 13.6191, t: 1605292686010, x: 17 },
                    min: {
                      c: 0.296,
                      h: 0.296,
                      l: 0.294,
                      n: 2,
                      o: 0.296,
                      t: 1684427880000,
                      v: 123.4866,
                      vw: 0,
                    },
                    prevDay: {
                      c: 0.281,
                      h: 0.59714,
                      l: 0.23706,
                      o: 0.27,
                      v: 6070178.786154971,
                      vw: 0.4076,
                    },
                    ticker: 'X:FSNUSD',
                    todaysChange: 0.012,
                    todaysChangePerc: 4.270463,
                    updated: 1605330008999,
                  },
                ],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      tickers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            day: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                                c: Type.Array(
                                  Type.Integer({ description: 'The condition code.' }),
                                  {
                                    description:
                                      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                                  },
                                ),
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
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Type.Integer({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                t: Type.Integer({
                                  description:
                                    'The Unix millisecond timestamp for the start of the aggregate window.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
                              },
                              { description: 'The most recent minute bar for this ticker.' },
                            ),
                            prevDay: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_c,day_h,day_l,day_o,day_v,lastTrade_c,lastTrade_i,lastTrade_p,lastTrade_s,lastTrade_t,lastTrade_x,min_c,min_h,min_l,min_o,min_v,prevDay_c,prevDay_h,prevDay_l,prevDay_o,prevDay_v,prevDay_vw\n16260.85,16428.4,15830.4,16418.07,105008.84231068,0,"[2]",464569520,16242.31,0.001933,1605294230780,4,16235.1,16264.29,16129.3,16257.51,19.30791925,0,16399.24,16418.07,16399.24,16418.07,0.99167108,16402.6893\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get current state for all tickers',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'All Tickers',
      tags: ['crypto:snapshot'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ tickers: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers/:ticker',
    describeRoute({
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded cryptocurrency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      operationId: 'GetCryptoSnapshotTicker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'ad92e92ce183112c593717f00dfebd2c',
                status: 'OK',
                ticker: {
                  day: {
                    c: 16260.85,
                    h: 16428.4,
                    l: 15830.4,
                    o: 16418.07,
                    v: 105008.84231068,
                    vw: 0,
                  },
                  lastTrade: {
                    c: [2],
                    i: '464569520',
                    p: 16242.31,
                    s: 0.001933,
                    t: 1605294230780,
                    x: 4,
                  },
                  min: {
                    c: 16235.1,
                    h: 16264.29,
                    l: 16129.3,
                    n: 558,
                    o: 16257.51,
                    t: 1684428960000,
                    v: 19.30791925,
                    vw: 0,
                  },
                  prevDay: {
                    c: 16399.24,
                    h: 16418.07,
                    l: 16399.24,
                    o: 16418.07,
                    v: 0.99167108,
                    vw: 16402.6893,
                  },
                  ticker: 'X:BTCUSD',
                  todaysChange: -156.93,
                  todaysChangePerc: -0.956935,
                  updated: 1605330008999,
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                    }),
                    Type.Object({
                      ticker: Type.Optional(
                        Type.Object(
                          {
                            day: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                                c: Type.Array(
                                  Type.Integer({ description: 'The condition code.' }),
                                  {
                                    description:
                                      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                                  },
                                ),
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
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Type.Integer({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                t: Type.Integer({
                                  description:
                                    'The Unix millisecond timestamp for the start of the aggregate window.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
                              },
                              { description: 'The most recent minute bar for this ticker.' },
                            ),
                            prevDay: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                          {
                            description:
                              'Contains the requested snapshot data for the specified ticker.',
                          },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_c,day_h,day_l,day_o,day_v,lastTrade_c,lastTrade_i,lastTrade_p,lastTrade_s,lastTrade_t,lastTrade_x,min_c,min_h,min_l,min_o,min_v,prevDay_c,prevDay_h,prevDay_l,prevDay_o,prevDay_v,prevDay_vw\n16260.85,16428.4,15830.4,16418.07,105008.84231068,0,"[2]",464569520,16242.31,0.001933,1605294230780,4,16235.1,16264.29,16129.3,16257.51,19.30791925,0,16399.24,16418.07,16399.24,16418.07,0.99167108,16402.6893\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get current state for a ticker',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Ticker',
      tags: ['crypto:snapshot'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers/:ticker/book',
    describeRoute({
      description:
        'Get the current level 2 book of a single ticker. This is the combined book from all of the exchanges.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      operationId: 'DeprecatedGetCryptoSnapshotTickerBook',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  askCount: 593.1412981600005,
                  asks: [
                    { p: 11454, x: { '2': 1 } },
                    { p: 11455, x: { '2': 1 } },
                  ],
                  bidCount: 694.951789670001,
                  bids: [
                    { p: 16303.17, x: { '1': 2 } },
                    { p: 16302.94, x: { '1': 0.02859424, '6': 0.023455 } },
                  ],
                  spread: -4849.17,
                  ticker: 'X:BTCUSD',
                  updated: 1605295074162,
                },
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.String({ description: "The status of this request's response." }),
                    Type.Object({
                      data: Type.Optional(
                        Type.Object({
                          askCount: Type.Number({
                            description: 'The combined total number of asks in the book.',
                          }),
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
                          bidCount: Type.Number({
                            description: 'The combined total number of bids in the book.',
                          }),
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
                          ticker: Type.String({
                            description: 'The exchange symbol that this item is traded under.',
                          }),
                          updated: Type.Integer({ description: 'The last updated timestamp.' }),
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'side,price,size,exchange\nbid,20292.97,0.01501,1\nbid,20291.93,0.00218483,1\nask,18445.61,0.22,1\nask,18463.07,0.00234104,1\nask,18464.83,0.04159475,1\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get current level 2 book for a ticker',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Ticker Full Book (L2)',
      tags: ['crypto:snapshot'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/:direction',
    describeRoute({
      description:
        "Get the current top 20 gainers or losers of the day in cryptocurrency markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
      operationId: 'GetCryptoSnapshotDirection',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                status: 'OK',
                tickers: [
                  {
                    day: {
                      c: 0.0374,
                      h: 0.062377,
                      l: 0.01162,
                      o: 0.044834,
                      v: 27313165.159427017,
                      vw: 0,
                    },
                    lastTrade: {
                      c: [2],
                      i: '517478762',
                      p: 0.0374,
                      s: 499,
                      t: 1604409649544,
                      x: 2,
                    },
                    min: {
                      c: 0.062377,
                      h: 0.062377,
                      l: 0.062377,
                      n: 2,
                      o: 0.062377,
                      t: 1684426740000,
                      v: 35420,
                      vw: 0,
                    },
                    prevDay: {
                      c: 0.01162,
                      h: 0.044834,
                      l: 0.01162,
                      o: 0.044834,
                      v: 53616273.36827199,
                      vw: 0.0296,
                    },
                    ticker: 'X:DRNUSD',
                    todaysChange: 0.02578,
                    todaysChangePerc: 221.858864,
                    updated: 1605330008999,
                  },
                ],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.String({ description: "The status of this request's response." }),
                    Type.Object({
                      tickers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            day: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                                c: Type.Array(
                                  Type.Integer({ description: 'The condition code.' }),
                                  {
                                    description:
                                      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                                  },
                                ),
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
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Type.Integer({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                t: Type.Integer({
                                  description:
                                    'The Unix millisecond timestamp for the start of the aggregate window.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
                              },
                              { description: 'The most recent minute bar for this ticker.' },
                            ),
                            prevDay: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_c,day_h,day_l,day_o,day_v,day_vw,lastTrade_c,lastTrade_i,lastTrade_p,lastTrade_s,lastTrade_t,lastTrade_x,day_c,day_h,day_l,day_o,day_v,day_vw,prevDay_c,prevDay_h,prevDay_l,prevDay_o,prevDay_v,prevDay_vw\n0.0374,0.062377,0.01162,0.044834,27313165.159427017,0,"[2]",517478762,0.0374,499,1604409649544,2,0.062377,0.062377,0.062377,0.062377,35420,0,0.01162,0.044834,0.01162,0.044834,53616273.36827199,0.0296\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get the current gainers / losers of the day',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Gainers/Losers',
      tags: ['crypto:snapshot'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ direction: Type.Union([Type.Literal('gainers'), Type.Literal('losers')]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/tickers',
    describeRoute({
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded forex symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetForexSnapshotTickers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                status: 'OK',
                tickers: [
                  {
                    day: { c: 0.11778221, h: 0.11812263, l: 0.11766631, o: 0.11797149, v: 77794 },
                    lastQuote: { a: 0.11780678, b: 0.11777952, t: 1605280919000, x: 48 },
                    min: {
                      c: 0.117769,
                      h: 0.11779633,
                      l: 0.11773698,
                      n: 1,
                      o: 0.11778,
                      t: 1684422000000,
                      v: 202,
                    },
                    prevDay: {
                      c: 0.11797258,
                      h: 0.11797258,
                      l: 0.11797149,
                      o: 0.11797149,
                      v: 2,
                      vw: 0,
                    },
                    ticker: 'C:HKDCHF',
                    todaysChange: -0.00019306,
                    todaysChangePerc: -0.1636482,
                    updated: 1605280919000,
                  },
                ],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      tickers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            day: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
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
                                t: Type.Integer({
                                  description: 'The millisecond accuracy timestamp of the quote.',
                                }),
                                x: Type.Integer({
                                  description: 'The exchange ID on which this quote happened.',
                                }),
                              },
                              { description: 'The most recent quote for this ticker.' },
                            ),
                            min: Type.Object(
                              {
                                c: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                ),
                                h: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                ),
                                l: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                ),
                                n: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The number of transactions in the aggregate window.',
                                  }),
                                ),
                                o: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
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
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                ),
                              },
                              { description: 'The most recent minute bar for this ticker.' },
                            ),
                            prevDay: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_c,day_h,day_l,day_o,day_v,lastQuote_a,lastQuote_b,lastQuote_i,lastQuote_t,lastQuote_x,min_c,min_h,min_l,min_o,min_v,prevDay_c,prevDay_h,prevDay_l,prevDay_o,prevDay_v,prevDay_vw\n1.18403,1.1906,1.18001,1.18725,83578,1.18403,1.18398,0,1606163759000,48,1.18396,1.18423,1.1838,1.18404,41,1.18724,1.18727,1.18725,1.18725,5,0\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get current state for all tickers',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'All Tickers',
      tags: ['fx:snapshot'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ tickers: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/tickers/:ticker',
    describeRoute({
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded currency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      operationId: 'GetForexSnapshotTicker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'ad76e76ce183002c5937a7f02dfebde4',
                status: 'OK',
                ticker: {
                  day: { c: 1.18403, h: 1.1906, l: 1.18001, o: 1.18725, v: 83578 },
                  lastQuote: { a: 1.18403, b: 1.18398, i: 0, t: 1606163759000, x: 48 },
                  min: {
                    c: 1.18396,
                    h: 1.18423,
                    l: 1.1838,
                    n: 85,
                    o: 1.18404,
                    t: 1684422000000,
                    v: 41,
                  },
                  prevDay: { c: 1.18724, h: 1.18727, l: 1.18725, o: 1.18725, v: 5, vw: 0 },
                  ticker: 'C:EURUSD',
                  todaysChange: -0.00316,
                  todaysChangePerc: -0.27458312,
                  updated: 1606163759000,
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                    }),
                    Type.Object({
                      ticker: Type.Optional(
                        Type.Object(
                          {
                            day: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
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
                                t: Type.Integer({
                                  description: 'The millisecond accuracy timestamp of the quote.',
                                }),
                                x: Type.Integer({
                                  description: 'The exchange ID on which this quote happened.',
                                }),
                              },
                              { description: 'The most recent quote for this ticker.' },
                            ),
                            min: Type.Object(
                              {
                                c: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                ),
                                h: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                ),
                                l: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                ),
                                n: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The number of transactions in the aggregate window.',
                                  }),
                                ),
                                o: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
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
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                ),
                              },
                              { description: 'The most recent minute bar for this ticker.' },
                            ),
                            prevDay: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                          {
                            description:
                              'Contains the requested snapshot data for the specified ticker.',
                          },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_c,day_h,day_l,day_o,day_v,lastQuote_a,lastQuote_b,lastQuote_i,lastQuote_t,lastQuote_x,min_c,min_h,min_l,min_o,min_v,prevDay_c,prevDay_h,prevDay_l,prevDay_o,prevDay_v,prevDay_vw\n1.18403,1.1906,1.18001,1.18725,83578,1.18403,1.18398,0,1606163759000,48,1.18396,1.18423,1.1838,1.18404,41,1.18724,1.18727,1.18725,1.18725,5,0\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get current state for a ticker',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Ticker',
      tags: ['fx:snapshot'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/:direction',
    describeRoute({
      description:
        "Get the current top 20 gainers or losers of the day in forex markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
      operationId: 'GetForexSnapshotDirection',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                status: 'OK',
                tickers: [
                  {
                    day: { c: 0.886156, h: 0.887111, l: 0.8825327, o: 0.8844732, v: 1041 },
                    lastQuote: { a: 0.8879606, b: 0.886156, t: 1605283204000, x: 48 },
                    min: {
                      c: 0.886156,
                      h: 0.886156,
                      l: 0.886156,
                      n: 1,
                      o: 0.886156,
                      t: 1684422000000,
                      v: 1,
                    },
                    prevDay: {
                      c: 0.8428527,
                      h: 0.889773,
                      l: 0.8428527,
                      o: 0.8848539,
                      v: 1078,
                      vw: 0,
                    },
                    ticker: 'C:PLNILS',
                    todaysChange: 0.0433033,
                    todaysChangePerc: 5.13770674,
                    updated: 1605330008999,
                  },
                ],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      tickers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            day: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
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
                                t: Type.Integer({
                                  description: 'The millisecond accuracy timestamp of the quote.',
                                }),
                                x: Type.Integer({
                                  description: 'The exchange ID on which this quote happened.',
                                }),
                              },
                              { description: 'The most recent quote for this ticker.' },
                            ),
                            min: Type.Object(
                              {
                                c: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                ),
                                h: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                ),
                                l: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                ),
                                n: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The number of transactions in the aggregate window.',
                                  }),
                                ),
                                o: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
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
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                ),
                              },
                              { description: 'The most recent minute bar for this ticker.' },
                            ),
                            prevDay: Type.Object(
                              {
                                c: Type.Number({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Type.Number({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Type.Number({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                o: Type.Number({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                v: Type.Number({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Type.Number({
                                  description: 'The volume weighted average price.',
                                }),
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
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example: {
                tickers:
                  'day_c,day_h,day_l,day_o,day_v,lastQuote_a,lastQuote_b,lastQuote_t,lastQuote_x,min_c,min_h,min_l,min_o,min_v,prevDay_c,prevDay_h,prevDay_l,prevDay_o,prevDay_v,prevDay_vw\n0.886156,0.887111,0.8825327,0.8844732,1041,0.8879606,0.886156,1605283204000,48,0.886156,0.886156,0.886156,0.886156,1,0.8428527,0.889773,0.8428527,0.8848539,1078,0\n',
              },
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get the current gainers / losers of the day',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Gainers/Losers',
      tags: ['fx:snapshot'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ direction: Type.Union([Type.Literal('gainers'), Type.Literal('losers')]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/tickers',
    describeRoute({
      description:
        'Get the most up-to-date market data for all traded stock symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetStocksSnapshotTickers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                status: 'OK',
                tickers: [
                  {
                    day: {
                      c: 20.506,
                      dv: '37216.0',
                      h: 20.64,
                      l: 20.506,
                      o: 20.64,
                      v: 37216,
                      vw: 20.616,
                    },
                    lastQuote: { P: 20.6, S: 22, p: 20.5, s: 13, t: 1605192959994246100 },
                    lastTrade: {
                      c: [14, 41],
                      ds: '2416.0',
                      i: '71675577320245',
                      p: 20.506,
                      s: 2416,
                      t: 1605192894630916600,
                      x: 4,
                    },
                    min: {
                      av: 37216,
                      c: 20.506,
                      dav: '37216.0',
                      dv: '5000.0',
                      h: 20.506,
                      l: 20.506,
                      n: 1,
                      o: 20.506,
                      t: 1684428600000,
                      v: 5000,
                      vw: 20.5105,
                    },
                    prevDay: { c: 20.63, h: 21, l: 20.5, o: 20.79, v: 292738, vw: 20.6939 },
                    ticker: 'BCAT',
                    todaysChange: -0.124,
                    todaysChangePerc: -0.601,
                    updated: 1605192894630916600,
                  },
                ],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      count: Type.Optional(
                        Type.Integer({
                          description: 'The total number of results for this request.',
                        }),
                      ),
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      tickers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            day: Type.Optional(
                              Type.Object(
                                {
                                  c: Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                  dv: Type.Optional(
                                    Type.String({
                                      description:
                                        'The volume including fractional shares, respresented as a string.',
                                    }),
                                  ),
                                  h: Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
                                  }),
                                  otc: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                    }),
                                  ),
                                  v: Type.Number({
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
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
                                  c: Type.Array(
                                    Type.Integer({ description: 'The condition code.' }),
                                    {
                                      description:
                                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                                    },
                                  ),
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
                                  s: Type.Integer({
                                    description: 'The size (volume) of the trade.',
                                  }),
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
                                    description:
                                      'The close price for the symbol in the given time period.',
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
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  n: Type.Integer({
                                    description:
                                      'The number of transactions in the aggregate window.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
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
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
                                },
                                { description: 'The most recent minute bar for this ticker.' },
                              ),
                            ),
                            prevDay: Type.Optional(
                              Type.Object(
                                {
                                  c: Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                  h: Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
                                  }),
                                  otc: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                    }),
                                  ),
                                  v: Type.Number({
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
                                },
                                { description: "The previous day's bar for this ticker." },
                              ),
                            ),
                            ticker: Type.Optional(
                              Type.String({
                                description: 'The exchange symbol that this item is traded under.',
                              }),
                            ),
                            todaysChange: Type.Optional(
                              Type.Number({
                                description: 'The value of the change from the previous day.',
                              }),
                            ),
                            todaysChangePerc: Type.Optional(
                              Type.Number({
                                description: 'The percentage change since the previous day.',
                              }),
                            ),
                            updated: Type.Optional(
                              Type.Integer({ description: 'The last updated timestamp.' }),
                            ),
                          }),
                          { description: 'An array of snapshot data for the specified tickers.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_o,day_h,day_l,day_c,day_v,day_vw,day_dv,quoteResponse_P,quoteResponse_S,quoteResponse_p,quoteResponse_s,quoteResponse_t,lastTrade_c,lastTrade_i,lastTrade_p,lastTrade_s,lastTrade_t,lastTrade_x,lastTrade_ds,min_o,min_h,min_l,min_c,min_v,min_vw,min_av,min_t,min_n,min_dv,min_dav,prevDay_o,prevDay_h,prevDay_l,prevDay_c,prevDay_v,prevDay_vw\n20.64,20.64,20.506,20.506,37216,20.616,"37216.0",20.6,22,20.5,13,1605192959994246144,"[14,41]",71675577320245,20.506,2416,1605192894630916608,4,"2416.0",20.506,20.506,20.506,20.506,5000,20.5105,37216,1684428600000,1,"5000.0","37216.0",20.79,21,20.5,20.63,292738,20.6939\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get current state for all tickers',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'All Tickers',
      tags: ['stocks:snapshot'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tickers: Type.Optional(Type.Array(Type.String())),
          include_otc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/tickers/:stocksTicker',
    describeRoute({
      description:
        'Get the most up-to-date market data for a single traded stock ticker.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetStocksSnapshotTicker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '657e430f1ae768891f018e08e03598d8',
                status: 'OK',
                ticker: {
                  day: {
                    c: 120.4229,
                    dv: '28727868.0',
                    h: 120.53,
                    l: 118.81,
                    o: 119.62,
                    v: 28727868,
                    vw: 119.725,
                  },
                  lastQuote: { P: 120.47, S: 4, p: 120.46, s: 8, t: 1605195918507251700 },
                  lastTrade: {
                    c: [14, 41],
                    ds: '236.0',
                    i: '4046',
                    p: 120.47,
                    s: 236,
                    t: 1605195918306274000,
                    x: 10,
                  },
                  min: {
                    av: 28724441,
                    c: 120.4201,
                    dav: '28724441.0',
                    dv: '270796.0',
                    h: 120.468,
                    l: 120.37,
                    n: 762,
                    o: 120.435,
                    t: 1684428720000,
                    v: 270796,
                    vw: 120.4129,
                  },
                  prevDay: {
                    c: 119.49,
                    h: 119.63,
                    l: 116.44,
                    o: 117.19,
                    v: 110597265,
                    vw: 118.4998,
                  },
                  ticker: 'AAPL',
                  todaysChange: 0.98,
                  todaysChangePerc: 0.82,
                  updated: 1605195918306274000,
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                    }),
                    Type.Object({
                      ticker: Type.Optional(
                        Type.Object(
                          {
                            day: Type.Optional(
                              Type.Object(
                                {
                                  c: Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                  dv: Type.Optional(
                                    Type.String({
                                      description:
                                        'The volume including fractional shares, respresented as a string.',
                                    }),
                                  ),
                                  h: Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
                                  }),
                                  otc: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                    }),
                                  ),
                                  v: Type.Number({
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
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
                                  c: Type.Array(
                                    Type.Integer({ description: 'The condition code.' }),
                                    {
                                      description:
                                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                                    },
                                  ),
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
                                  s: Type.Integer({
                                    description: 'The size (volume) of the trade.',
                                  }),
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
                                    description:
                                      'The close price for the symbol in the given time period.',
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
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  n: Type.Integer({
                                    description:
                                      'The number of transactions in the aggregate window.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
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
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
                                },
                                { description: 'The most recent minute bar for this ticker.' },
                              ),
                            ),
                            prevDay: Type.Optional(
                              Type.Object(
                                {
                                  c: Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                  h: Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
                                  }),
                                  otc: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                    }),
                                  ),
                                  v: Type.Number({
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
                                },
                                { description: "The previous day's bar for this ticker." },
                              ),
                            ),
                            ticker: Type.Optional(
                              Type.String({
                                description: 'The exchange symbol that this item is traded under.',
                              }),
                            ),
                            todaysChange: Type.Optional(
                              Type.Number({
                                description: 'The value of the change from the previous day.',
                              }),
                            ),
                            todaysChangePerc: Type.Optional(
                              Type.Number({
                                description: 'The percentage change since the previous day.',
                              }),
                            ),
                            updated: Type.Optional(
                              Type.Integer({ description: 'The last updated timestamp.' }),
                            ),
                          },
                          {
                            description:
                              'Contains the requested snapshot data for the specified ticker.',
                          },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_o,day_h,day_l,day_c,day_v,day_vw,day_dv,quoteResponse_P,quoteResponse_S,quoteResponse_p,quoteResponse_s,quoteResponse_t,lastTrade_c,lastTrade_i,lastTrade_p,lastTrade_s,lastTrade_t,lastTrade_x,lastTrade_ds,min_o,min_h,min_l,min_c,min_v,min_vw,min_av,min_t,min_n,min_dv,min_dav,prevDay_o,prevDay_h,prevDay_l,prevDay_c,prevDay_v,prevDay_vw\n119.62,120.53,118.81,120.4229,28727868,119.725,"28727868.0",120.47,4,120.46,8,1605195918507251817,"[14,41]",4046,120.47,236,1605195918306274031,10,"236.0",120.435,120.468,120.37,120.4201,270796,120.4129,28724441,1684428720000,762,"270796.0","28724441.0",117.19,119.63,116.44,119.49,110597265,118.4998\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get current state for a ticker',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Ticker',
      tags: ['stocks:snapshot'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stocksTicker: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/:direction',
    describeRoute({
      description:
        "Get the most up-to-date market data for the current top 20 gainers or losers of the day in the stocks/equities markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\nThis output will only include tickers with a trading volume of 10,000 or more.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges.\n",
      operationId: 'GetStocksSnapshotDirection',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                status: 'OK',
                tickers: [
                  {
                    day: {
                      c: 14.2284,
                      dv: '133963.0',
                      h: 15.09,
                      l: 14.2,
                      o: 14.33,
                      v: 133963,
                      vw: 14.5311,
                    },
                    lastQuote: { P: 14.44, S: 11, p: 14.2, s: 25, t: 1605195929997325600 },
                    lastTrade: {
                      c: [63],
                      ds: '536.0',
                      i: '79372124707124',
                      p: 14.2284,
                      s: 536,
                      t: 1605195848258266000,
                      x: 4,
                    },
                    min: {
                      av: 133963,
                      c: 14.2284,
                      dav: '133963.0',
                      dv: '6108.0',
                      h: 14.325,
                      l: 14.2,
                      n: 5,
                      o: 14.28,
                      t: 1684428600000,
                      v: 6108,
                      vw: 14.2426,
                    },
                    prevDay: { c: 0.73, h: 0.799, l: 0.73, o: 0.75, v: 1568097, vw: 0.7721 },
                    ticker: 'PDS',
                    todaysChange: 13.498,
                    todaysChangePerc: 1849.096,
                    updated: 1605195848258266000,
                  },
                ],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.String({
                        description: "The status of this request's response.",
                      }),
                    }),
                    Type.Object({
                      tickers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            day: Type.Optional(
                              Type.Object(
                                {
                                  c: Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                  dv: Type.Optional(
                                    Type.String({
                                      description:
                                        'The volume including fractional shares, respresented as a string.',
                                    }),
                                  ),
                                  h: Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
                                  }),
                                  otc: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                    }),
                                  ),
                                  v: Type.Number({
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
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
                                  c: Type.Array(
                                    Type.Integer({ description: 'The condition code.' }),
                                    {
                                      description:
                                        'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                                    },
                                  ),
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
                                  s: Type.Integer({
                                    description: 'The size (volume) of the trade.',
                                  }),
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
                                    description:
                                      'The close price for the symbol in the given time period.',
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
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  n: Type.Integer({
                                    description:
                                      'The number of transactions in the aggregate window.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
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
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
                                },
                                { description: 'The most recent minute bar for this ticker.' },
                              ),
                            ),
                            prevDay: Type.Optional(
                              Type.Object(
                                {
                                  c: Type.Number({
                                    description:
                                      'The close price for the symbol in the given time period.',
                                  }),
                                  h: Type.Number({
                                    description:
                                      'The highest price for the symbol in the given time period.',
                                  }),
                                  l: Type.Number({
                                    description:
                                      'The lowest price for the symbol in the given time period.',
                                  }),
                                  o: Type.Number({
                                    description:
                                      'The open price for the symbol in the given time period.',
                                  }),
                                  otc: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                    }),
                                  ),
                                  v: Type.Number({
                                    description:
                                      'The trading volume of the symbol in the given time period.',
                                  }),
                                  vw: Type.Number({
                                    description: 'The volume weighted average price.',
                                  }),
                                },
                                { description: "The previous day's bar for this ticker." },
                              ),
                            ),
                            ticker: Type.Optional(
                              Type.String({
                                description: 'The exchange symbol that this item is traded under.',
                              }),
                            ),
                            todaysChange: Type.Optional(
                              Type.Number({
                                description: 'The value of the change from the previous day.',
                              }),
                            ),
                            todaysChangePerc: Type.Optional(
                              Type.Number({
                                description: 'The percentage change since the previous day.',
                              }),
                            ),
                            updated: Type.Optional(
                              Type.Integer({ description: 'The last updated timestamp.' }),
                            ),
                          }),
                          { description: 'An array of snapshot data for the specified tickers.' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'text/csv': {
              example:
                'day_o,day_h,day_l,day_c,day_v,day_vw,day_dv,quoteResponse_P,quoteResponse_S,quoteResponse_p,quoteResponse_s,quoteResponse_t,lastTrade_c,lastTrade_i,lastTrade_p,lastTrade_s,lastTrade_t,lastTrade_x,lastTrade_ds,min_o,min_h,min_l,min_c,min_v,min_vw,min_av,min_t,min_n,min_dv,min_dav,prevDay_o,prevDay_h,prevDay_l,prevDay_c,prevDay_v,prevDay_vw\n14.33,15.09,14.2,14.2284,133963,14.5311,"133963.0",14.44,11,14.2,25,1605195929997325568,"[63]",79372124707124,14.2284,536,1605195848258266112,4,"536.0",14.28,14.325,14.2,14.2284,6108,14.2426,133963,1684428600000,5,"6108.0","133963.0",0.75,0.799,0.73,0.73,1568097,0.7721\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get the current tickers of the day',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Gainers/Losers',
      tags: ['stocks:snapshot'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ direction: Type.Union([Type.Literal('gainers'), Type.Literal('losers')]) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_otc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ticks/stocks/nbbo/:ticker/:date',
    describeRoute({
      description: 'Get NBBO quotes for a given ticker symbol on a specified date.\n',
      operationId: 'DeprecatedGetHistoricStocksQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                db_latency: 43,
                map: {
                  P: { name: 'ask_price', type: 'float64' },
                  S: { name: 'ask_size', type: 'int' },
                  X: { name: 'ask_exchange', type: 'int' },
                  c: { name: 'conditions', type: 'int' },
                  f: { name: 'trf_timestamp', type: 'int64' },
                  i: { name: 'indicators', type: 'int' },
                  p: { name: 'bid_price', type: 'float64' },
                  q: { name: 'sequence_number', type: 'int' },
                  s: { name: 'bid_size', type: 'int' },
                  t: { name: 'sip_timestamp', type: 'int64' },
                  x: { name: 'bid_exchange', type: 'int' },
                  y: { name: 'participant_timestamp', type: 'int64' },
                  z: { name: 'tape', type: 'int' },
                },
                results: [
                  {
                    P: 0,
                    S: 0,
                    X: 0,
                    c: [1],
                    p: 102.7,
                    q: 2060,
                    s: 60,
                    t: 1517562000065700400,
                    x: 11,
                    y: 1517562000065321200,
                    z: 3,
                  },
                  {
                    P: 0,
                    S: 0,
                    X: 0,
                    c: [1],
                    p: 170,
                    q: 2061,
                    s: 2,
                    t: 1517562000065791500,
                    x: 11,
                    y: 1517562000065408300,
                    z: 3,
                  },
                ],
                results_count: 2,
                success: true,
                ticker: 'AAPL',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      db_latency: Type.Optional(
                        Type.Integer({
                          description:
                            'Latency in milliseconds for the query results from the database.',
                        }),
                      ),
                      results_count: Type.Optional(
                        Type.Integer({
                          description: 'The total number of results for this request.',
                        }),
                      ),
                      success: Type.Optional(
                        Type.Boolean({
                          description: 'Whether or not this query was executed successfully.',
                        }),
                      ),
                      ticker: Type.Optional(
                        Type.String({
                          description: 'The exchange symbol that this item is traded under.',
                        }),
                      ),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Intersect([
                            Type.Object({
                              T: Type.String({
                                description: 'The exchange symbol that this item is traded under.',
                              }),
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
                              i: Type.Array(
                                Type.Integer({ description: 'The indicator code.\n' }),
                                {
                                  description:
                                    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                                },
                              ),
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
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'A list of quotes.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Quotes (NBBO)',
      tags: ['stocks:quotes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ticker: Type.String(), date: Type.String({ format: 'date' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(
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
          timestampLimit: Type.Optional(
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
          reverse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ticks/stocks/trades/:ticker/:date',
    describeRoute({
      description: 'Get trades for a given ticker symbol on a specified date.\n',
      operationId: 'DeprecatedGetHistoricStocksTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                db_latency: 11,
                map: {
                  I: { name: 'orig_id', type: 'string' },
                  c: { name: 'conditions', type: 'int' },
                  e: { name: 'correction', type: 'int' },
                  f: { name: 'trf_timestamp', type: 'int64' },
                  i: { name: 'id', type: 'string' },
                  p: { name: 'price', type: 'float64' },
                  q: { name: 'sequence_number', type: 'int64' },
                  r: { name: 'trf_id', type: 'int' },
                  s: { name: 'size', type: 'int' },
                  t: { name: 'sip_timestamp', type: 'int64' },
                  x: { name: 'exchange', type: 'int' },
                  y: { name: 'participant_timestamp', type: 'int64' },
                  z: { name: 'tape', type: 'int' },
                },
                results: [
                  {
                    c: [12, 41],
                    i: '1',
                    p: 171.55,
                    q: 1063,
                    s: 100,
                    t: 1517562000016036600,
                    x: 11,
                    y: 1517562000015577000,
                    z: 3,
                  },
                  {
                    c: [12, 41],
                    i: '2',
                    p: 171.55,
                    q: 1064,
                    s: 100,
                    t: 1517562000016038100,
                    x: 11,
                    y: 1517562000015577600,
                    z: 3,
                  },
                ],
                results_count: 2,
                success: true,
                ticker: 'AAPL',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      db_latency: Type.Optional(
                        Type.Integer({
                          description:
                            'Latency in milliseconds for the query results from the database.',
                        }),
                      ),
                      results_count: Type.Optional(
                        Type.Integer({
                          description: 'The total number of results for this request.',
                        }),
                      ),
                      success: Type.Optional(
                        Type.Boolean({
                          description: 'Whether or not this query was executed successfully.',
                        }),
                      ),
                      ticker: Type.Optional(
                        Type.String({
                          description: 'The exchange symbol that this item is traded under.',
                        }),
                      ),
                    }),
                    Type.Object({
                      results: Type.Optional(
                        Type.Array(
                          Type.Intersect([
                            Type.Object({
                              T: Type.String({
                                description: 'The exchange symbol that this item is traded under.',
                              }),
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
                                description:
                                  'The ID for the Trade Reporting Facility where the trade took place.\n',
                              }),
                              s: Type.Number({
                                description: 'The size of a trade (also known as volume).\n',
                              }),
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
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'A list of trades.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Trades',
      tags: ['stocks:trades'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ticker: Type.String(), date: Type.String({ format: 'date' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(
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
          timestampLimit: Type.Optional(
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
          reverse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
