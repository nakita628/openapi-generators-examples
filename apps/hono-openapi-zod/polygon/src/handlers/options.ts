import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const optionsHandler = new Hono()
  .get(
    '/options/v1/admin-messages',
    describeRoute({
      description:
        "OPRA administrative messages: the free-text channel of the OPRA feed, carrying FLEX option prints and quotes, operational notices, and other messages that don't fit a fixed format. One record per OPRA Category C message, written once and never modified.",
      operationId: 'get_options_v1_admin-messages',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/options/v1/admin-messages?cursor=YXA9dGltZXN0YW1wPTE3OTM5MTE0NDI5MzA1NjgwNzkmbGltaXQ9MiZzb3J0PXRpbWVzdGFtcC5hc2M',
                request_id: '9b1c3f7a2e5d4b8c6f0a1d2e3b4c5d6e',
                results: [
                  {
                    exchange: 302,
                    id: '1793911442930568079-4043826282',
                    message: 'FLEX AAPL 20270115 C 00200000 PRINT 150 @ 12.35',
                    sequence_number: 4043826282,
                    timestamp: 1793911442930568200,
                  },
                  {
                    exchange: 300,
                    id: '1793911460115302244-4043826283',
                    message: 'OPRA SYSTEM NORMAL',
                    retransmission: true,
                    sequence_number: 4043826283,
                    timestamp: 1793911460115302100,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  results: z
                    .array(
                      z.object({
                        exchange: z
                          .int32()
                          .meta({
                            description: 'The exchange ID. See Exchanges mapping for details.',
                          }),
                        id: z
                          .string()
                          .meta({
                            description:
                              'The unique identifier for this admin message, composed of the SIP timestamp and the sequence number.',
                          }),
                        message: z
                          .string()
                          .meta({
                            description: 'The administrative message text as distributed by OPRA.',
                          }),
                        retransmission: z
                          .boolean()
                          .meta({
                            description:
                              'True if this record was retransmitted. Omitted when false.',
                          })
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        exchange: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('timestamp.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics',
    describeRoute({
      description:
        'Daily end-of-day greeks and implied volatility for every listed US options contract, with every input used to compute them.',
      operationId: 'get_options_v1_analytics',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'c1d4a9e07b2f4f6e9a3b5d8e2f1c0a7b',
                results: [
                  {
                    ask: 9.5,
                    bid: 9.35,
                    contract_type: 'call',
                    date: '2026-10-29',
                    delta: 0.5312,
                    dividend_yield: 0,
                    exercise_style: 'american',
                    expiration_date: '2026-11-21',
                    gamma: 0.0218,
                    implied_volatility: 0.5137,
                    model: 'binomial',
                    open_interest: 14823,
                    option_price: 9.425,
                    quote_timestamp: 1793303099841234000,
                    rho: 0.0689,
                    risk_free_rate: 0.0431,
                    root: 'AMD',
                    strike_price: 220,
                    theta: -0.3861,
                    ticker: 'O:AMD261121C00220000',
                    underlying_price: 221.35,
                    underlying_ticker: 'AMD',
                    underlying_timestamp: 1793303099812004400,
                    vega: 0.2204,
                    volume: 6210,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                        date: z.iso
                          .date()
                          .meta({ description: 'The trading date the values reflect' }),
                        delta: z
                          .number()
                          .meta({
                            description: 'Change in option price per $1 move in the underlying',
                          })
                          .exactOptional(),
                        dividend_yield: z
                          .number()
                          .meta({
                            description:
                              'The most recent regular dividend by ex-date times its yearly frequency, divided by underlying_price, as a decimal. 0 if none',
                          }),
                        exercise_style: z.string().meta({ description: 'american or european' }),
                        expiration_date: z.iso
                          .date()
                          .meta({ description: 'Contract expiration date' }),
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
                        root: z
                          .string()
                          .meta({ description: 'Option root symbol' })
                          .exactOptional(),
                        strike_price: z.number().meta({ description: 'Contract strike price' }),
                        theta: z
                          .number()
                          .meta({ description: 'Change in option price per calendar day' })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({
                            description:
                              'Options contract ticker in Massive format (e.g. O:AMD261121C00220000)',
                          }),
                        underlying_price: z
                          .number()
                          .meta({
                            description:
                              'Underlying price used by the solver: the last SIP trade, or the last published index value, at or before 15 minutes before the close',
                          })
                          .exactOptional(),
                        underlying_ticker: z
                          .string()
                          .meta({ description: 'Underlying symbol' })
                          .exactOptional(),
                        underlying_timestamp: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Nanosecond timestamp of the underlying price used',
                          })
                          .exactOptional(),
                        vega: z
                          .number()
                          .meta({
                            description:
                              'Change in option price per 1 point move in implied volatility',
                          })
                          .exactOptional(),
                        volume: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Contracts traded on date' }),
                      }),
                    )
                    .meta({ description: 'The results for this request.' }),
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/expiration',
    describeRoute({
      description:
        'Daily options analytics per underlying asset and expiration date: open interest, max pain, gamma exposure and delta exposure. Only standard contracts that deliver 100 shares count.',
      operationId: 'get_options_v1_analytics_expiration',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/options/v1/analytics/expiration?cursor=YXA9ZGF0ZT0yMDI2LTEwLTI5JnVuZGVybHlpbmdfdGlja2VyPUFBUEwmZXhwaXJhdGlvbl9kYXRlPTIwMjYtMTEtMDQmbGltaXQ9MiZzb3J0PWRhdGUuZGVzYw',
                request_id: '2a6d9f1c4e7b4a3d8f5c0e2b6d9a1f4c',
                results: [
                  {
                    date: '2026-10-29',
                    delta_exposure: 1489882581.1,
                    excluded_open_interest: 0,
                    expiration_date: '2026-10-30',
                    gamma_exposure: 474342855.02,
                    gamma_exposure_calls: 683276314.77,
                    gamma_exposure_puts: -208933459.75,
                    max_pain: 342.5,
                    open_interest: 323918,
                    open_interest_calls: 152319,
                    open_interest_puts: 171599,
                    open_interest_with_greeks: 230928,
                    underlying_price: 349.5103,
                    underlying_ticker: 'AAPL',
                  },
                  {
                    date: '2026-10-29',
                    delta_exposure: 278960473.2,
                    excluded_open_interest: 0,
                    expiration_date: '2026-11-04',
                    gamma_exposure: 57835242.23,
                    gamma_exposure_calls: 76884104.38,
                    gamma_exposure_puts: -19048862.14,
                    max_pain: 345,
                    open_interest: 43909,
                    open_interest_calls: 31819,
                    open_interest_puts: 12090,
                    open_interest_with_greeks: 43325,
                    underlying_price: 349.5103,
                    underlying_ticker: 'AAPL',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                            description:
                              'The expiration date of the contracts (formatted as YYYY-MM-DD).',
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/strike',
    describeRoute({
      description:
        'Daily options analytics per underlying asset and strike price, summed over all expiration dates: open interest, gamma exposure and delta exposure. Only standard contracts that deliver 100 shares count.',
      operationId: 'get_options_v1_analytics_strike',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/options/v1/analytics/strike?cursor=YXA9ZGF0ZT0yMDI2LTEwLTI5JnVuZGVybHlpbmdfdGlja2VyPUFBUEwmc3RyaWtlX3ByaWNlPTI3NSZsaW1pdD0yJnNvcnQ9ZGF0ZS5kZXNj',
                request_id: '8c1f4a7e2d9b4c6a8e0f3b5d7a9c2e4f',
                results: [
                  {
                    date: '2026-10-29',
                    delta_exposure: 1210104246.61,
                    excluded_open_interest: 0,
                    gamma_exposure: -6163058.32,
                    gamma_exposure_calls: 8429392.85,
                    gamma_exposure_puts: -14592451.17,
                    open_interest: 121620,
                    open_interest_calls: 42255,
                    open_interest_puts: 79365,
                    open_interest_with_greeks: 120246,
                    strike_price: 270,
                    underlying_price: 349.5103,
                    underlying_ticker: 'AAPL',
                  },
                  {
                    date: '2026-10-29',
                    delta_exposure: 327167756.5,
                    excluded_open_interest: 0,
                    gamma_exposure: -3144262.25,
                    gamma_exposure_calls: 2151783.38,
                    gamma_exposure_puts: -5296045.63,
                    open_interest: 41946,
                    open_interest_calls: 11138,
                    open_interest_puts: 30808,
                    open_interest_with_greeks: 41279,
                    strike_price: 275,
                    underlying_price: 349.5103,
                    underlying_ticker: 'AAPL',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/underlying',
    describeRoute({
      description:
        'Daily options analytics per underlying asset: open interest, put/call ratio, gamma exposure, delta exposure, the call and put walls, and the gamma flip. Only standard contracts that deliver 100 shares count.',
      operationId: 'get_options_v1_analytics_underlying',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '5e2b7c9d1a4f4e8b9c3d6a0f2b8e1d7c',
                results: [
                  {
                    call_wall: 350,
                    date: '2026-10-29',
                    delta_exposure: 42543166702.46,
                    excluded_open_interest: 0,
                    gamma_exposure: 1447588925.97,
                    gamma_exposure_calls: 2437000732.98,
                    gamma_exposure_puts: -989411807.01,
                    gamma_flip: 348.11,
                    open_interest: 4888327,
                    open_interest_calls: 2667328,
                    open_interest_puts: 2220999,
                    open_interest_with_greeks: 4604696,
                    put_call_ratio: 0.8327,
                    put_wall: 345,
                    underlying_price: 349.5103,
                    underlying_ticker: 'AAPL',
                  },
                  {
                    call_wall: 600,
                    date: '2026-10-29',
                    delta_exposure: 41932960361.16,
                    excluded_open_interest: 0,
                    gamma_exposure: 463709891.37,
                    gamma_exposure_calls: 786519563.56,
                    gamma_exposure_puts: -322809672.19,
                    gamma_flip: 548.65,
                    open_interest: 2598431,
                    open_interest_calls: 1592013,
                    open_interest_puts: 1006418,
                    open_interest_with_greeks: 2502487,
                    put_call_ratio: 0.6322,
                    put_wall: 500,
                    underlying_price: 563.56,
                    underlying_ticker: 'AMD',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
        underlying_ticker: z.string().exactOptional(),
        'underlying_ticker.any_of': z.string().exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/exchanges',
    describeRoute({
      description:
        'US options exchanges and trading venues including traditional options exchanges (CBOE, ISE, etc.), Securities Information Processors (SIP), and other options market infrastructure for derivatives trading.',
      operationId: 'get_options_v1_exchanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                request_id: 1,
                results: [
                  {
                    id: '302',
                    locale: 'US',
                    mic: 'XCBO',
                    name: 'Chicago Board Options Exchange',
                    operating_mic: 'XCBO',
                    participant_id: 'C',
                    type: 'exchange',
                    url: 'https://www.cboe.com',
                  },
                  {
                    acronym: 'ISE',
                    id: '308',
                    locale: 'US',
                    mic: 'XISX',
                    name: 'International Securities Exchange, LLC',
                    operating_mic: 'XISX',
                    participant_id: 'I',
                    type: 'exchange',
                    url: 'https://www.nasdaq.com/solutions/nasdaq-ise',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                          .meta({
                            description:
                              'Numeric identifier for the options trading venue or exchange.',
                          }),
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
                          .meta({
                            description:
                              'Full official name of the options exchange or trading venue.',
                          }),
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/open-interest',
    describeRoute({
      description:
        "Daily open interest for every US options contract as reported by OPRA, one row per contract per trading day, with the contract's underlying, type, expiration and strike.",
      operationId: 'get_options_v1_open-interest',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/options/v1/open-interest?cursor=YXA9ZGF0ZT0yMDI2LTAxLTIyJnRpY2tlcj1POlNQWTI2MDEyM0MwMDY4NzAwMCZsaW1pdD0yJnNvcnQ9ZGF0ZS5kZXNj',
                request_id: '6f1d2c9a8b7e4d3c2b1a0f9e8d7c6b5a',
                results: [
                  {
                    contract_type: 'put',
                    date: '2026-01-22',
                    expiration_date: '2026-01-23',
                    open_interest: 9871,
                    root: 'SPY',
                    strike_price: 687,
                    ticker: 'O:SPY260123P00687000',
                    underlying_ticker: 'SPY',
                  },
                  {
                    contract_type: 'call',
                    date: '2026-01-22',
                    expiration_date: '2026-01-23',
                    open_interest: 15234,
                    root: 'SPY',
                    strike_price: 687,
                    ticker: 'O:SPY260123C00687000',
                    underlying_ticker: 'SPY',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                          .meta({
                            description: 'The date the contract expires (formatted as YYYY-MM-DD).',
                          })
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
                          .meta({
                            description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
                          }),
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/open-interest/underlying',
    describeRoute({
      description:
        "Daily open interest for US options rolled up across each underlying's whole chain, as reported by OPRA, with the call and put split.",
      operationId: 'get_options_v1_open-interest_underlying',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/options/v1/open-interest/underlying?cursor=YXA9ZGF0ZT0yMDI2LTAxLTIyJnVuZGVybHlpbmdfdGlja2VyPVFRUSZsaW1pdD0yJnNvcnQ9ZGF0ZS5kZXNj',
                request_id: '0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d',
                results: [
                  {
                    date: '2026-01-23',
                    open_interest: 20987654,
                    open_interest_calls: 8765432,
                    open_interest_puts: 12222222,
                    underlying_ticker: 'SPY',
                  },
                  {
                    date: '2026-01-23',
                    open_interest: 9876543,
                    open_interest_calls: 4321098,
                    open_interest_puts: 5555445,
                    underlying_ticker: 'QQQ',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                          .meta({
                            description:
                              'Total open interest across every contract on the underlying.',
                          })
                          .exactOptional(),
                        open_interest_calls: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              "Total open interest across the underlying's call contracts.",
                          }),
                        open_interest_puts: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              "Total open interest across the underlying's put contracts.",
                          }),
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/unusual-trades',
    describeRoute({
      description:
        'Contains unusual trades for US options contracts, from real-time data for the most recent days and from historical trade records before that. A trade qualifies when its notional premium (price x size x 100) is $100,000 or more, when its size is 1,000 contracts or more, or when it is an intermarket sweep (condition 219). Cancels, late reports, and compression trades are excluded. The flags column lists every case the trade meets. Each record captures trade execution details including pricing, timing, and exchange information.',
      operationId: 'get_options_v1_unusual-trades',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                next_url: 'https://api.massive.com/options/v1/unusual-trades?cursor=eyJsaW1pd...',
                request_id: 'a3f8b2c1d4e5f6a7',
                results: [
                  {
                    conditions: [227],
                    exchange: 316,
                    flags: ['block_premium'],
                    price: 15.25,
                    root: 'SPY',
                    sequence_number: 112233,
                    sip_timestamp: 1761751432123456800,
                    size: 120,
                    ticker: 'O:SPY260123C00687000',
                    underlying_ticker: 'SPY',
                  },
                  {
                    conditions: [219],
                    exchange: 304,
                    flags: ['block_premium', 'iso'],
                    price: 42.1,
                    root: 'SPXW',
                    sequence_number: 98765,
                    sip_timestamp: 1761751431987654400,
                    size: 25,
                    ticker: 'O:SPXW261218C06000000',
                    underlying_ticker: 'SPX',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                          .meta({
                            description:
                              'The size of a trade (also known as volume), in contracts.',
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({
                            description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
                          }),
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
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('sip_timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/quotes/:ticker',
    describeRoute({
      description:
        'Contains NBBO (National Best Bid and Offer) quote records for US options contracts, capturing bid/ask prices, sizes, and exchange attribution at nanosecond precision.',
      operationId: 'get_options_v3_quotes_ticker',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  results: z
                    .array(
                      z.object({
                        ask_exchange: z
                          .int32()
                          .meta({
                            description: 'The exchange ID reporting the ask side of the quote.',
                          }),
                        ask_price: z.number().meta({ description: 'The ask price.' }),
                        ask_size: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'The size available at the ask price.' }),
                        bid_exchange: z
                          .int32()
                          .meta({
                            description: 'The exchange ID reporting the bid side of the quote.',
                          }),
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
                          .meta({
                            description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
                          }),
                      }),
                    )
                    .meta({ description: 'The results for this request.' }),
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator('param', z.object({ ticker: z.string() })),
    validator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/trades/:ticker',
    describeRoute({
      description:
        'Contains individual trade transactions for US options contracts, capturing trade execution details including pricing, timing, and exchange information.',
      operationId: 'get_options_v3_trades_ticker',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  next_url: z
                    .string()
                    .meta({
                      description: 'If present, this value can be used to fetch the next page.',
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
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
                          .meta({
                            description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
                          }),
                      }),
                    )
                    .meta({ description: 'The results for this request.' }),
                  status: z
                    .literal('OK')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'A message describing the source of the error.' }),
                  request_id: z
                    .string()
                    .meta({ description: 'A request id assigned by the server.' }),
                  status: z
                    .literal('ERROR')
                    .meta({ description: "The status of this request's response." }),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_options'],
    }),
    validator('param', z.object({ ticker: z.string() })),
    validator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
