import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const stocksHandler = new Hono()
  .get(
    '/stocks/dev/trades/:ticker',
    describeRoute({
      description:
        'Contains individual trade transactions for US stocks, capturing trade execution details including pricing, timing, and exchange information.',
      operationId: 'get_stocks_dev_trades_ticker',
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
                        size: z
                          .int32()
                          .meta({ description: 'The size of a trade (also known as volume).' }),
                        size_fraction: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The fractional size of a trade (also known as volume).',
                          }),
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
                            description:
                              'The ID for the Trade Reporting Facility where the trade took place.',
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
      tags: ['us_stocks_all'],
    }),
    validator('param', z.object({ ticker: z.string() })),
    validator(
      'query',
      z.object({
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
    '/stocks/filings/10-K/vX/sections',
    describeRoute({
      description:
        'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
      operationId: 'get_stocks_filings_10-K_vX_sections',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                next_url:
                  'https://api.massive.com/stocks/filings/10-K/vX/sections?cursor=eyJsaW1pd...',
                request_id: 'a3f8b2c1d4e5f6g7',
                results: [
                  {
                    cik: '0000320193',
                    filing_date: '2023-11-03',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/320193/0000320193-23-000106.txt',
                    period_end: '2023-09-30',
                    section: 'risk_factors',
                    text: 'Item 1A. Risk Factors\n\nInvesting in our stock involves risk. In addition to the other information in this Annual Report on Form 10-K, the following risk factors should be carefully considered...',
                    ticker: 'AAPL',
                  },
                  {
                    cik: '0000789019',
                    filing_date: '2023-07-27',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/789019/0000950170-23-035122.txt',
                    period_end: '2023-06-30',
                    section: 'risk_factors',
                    text: 'Item 1A. RISK FACTORS\n\nOur operations and financial results are subject to various risks and uncertainties...',
                    ticker: 'MSFT',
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
                            description:
                              'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('period_end.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/10-K/vX_0/sections',
    describeRoute({
      description:
        'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
      operationId: 'get_stocks_filings_10-K_vX_0_sections',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                next_url:
                  'https://api.massive.com/stocks/filings/10-K/vX/sections?cursor=eyJsaW1pd...',
                request_id: 'a3f8b2c1d4e5f6g7',
                results: [
                  {
                    cik: '0000320193',
                    filing_date: '2023-11-03',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/320193/0000320193-23-000106.txt',
                    period_end: '2023-09-30',
                    section: 'risk_factors',
                    text: 'Item 1A. Risk Factors\n\nInvesting in our stock involves risk. In addition to the other information in this Annual Report on Form 10-K, the following risk factors should be carefully considered...',
                    ticker: 'AAPL',
                  },
                  {
                    cik: '0000789019',
                    filing_date: '2023-07-27',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/789019/0000950170-23-035122.txt',
                    period_end: '2023-06-30',
                    section: 'risk_factors',
                    text: 'Item 1A. RISK FACTORS\n\nOur operations and financial results are subject to various risks and uncertainties...',
                    ticker: 'MSFT',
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
                            description:
                              'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('period_end.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/8-K/vX/disclosures',
    describeRoute({
      description:
        'SEC 8-K filing disclosure categorization. A single 8-K filing can produce multiple rows when it covers multiple disclosure types — each row represents one tagged disclosure within the filing, classified into primary, secondary, and tertiary categories with a supporting text excerpt. The full classification list is available at /stocks/taxonomies/vX/disclosures.',
      operationId: 'get_stocks_filings_8-K_vX_disclosures',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                next_url:
                  'https://api.massive.com/stocks/filings/8-K/vX/disclosures?cursor=eyJsaW1pd...',
                request_id: 'b4e7c2a1f3d8e9g0',
                results: [
                  {
                    accession_number: '0000320193-25-000010',
                    cik: '0000320193',
                    filing_date: '2025-01-14',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/320193/0000320193-25-000010.txt',
                    primary_category: 'financial_results',
                    secondary_category: 'earnings_announcement',
                    supporting_text:
                      'On January 14, 2025, Apple Inc. announced financial results for the fiscal quarter ended December 28, 2024.',
                    tertiary_category: 'quarterly_results',
                    tickers: ['AAPL'],
                  },
                  {
                    accession_number: '0000004962-25-000002',
                    cik: '0000004962',
                    filing_date: '2025-01-15',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/4962/0000004962-25-000002.txt',
                    primary_category: 'regulatory_compliance',
                    secondary_category: 'regulation_fd',
                    supporting_text:
                      'American Express Company is hereby furnishing below delinquency and write-off statistics for its U.S. Consumer and Small Business portfolios.',
                    tertiary_category: 'financial_data_disclosure',
                    tickers: ['AXP'],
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
                        accession_number: z
                          .string()
                          .meta({
                            description:
                              "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
                          })
                          .exactOptional(),
                        cik: z
                          .string()
                          .meta({
                            description:
                              'SEC Central Index Key of the filer (10 digits, zero-padded).',
                          })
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/8-K/vX/text',
    describeRoute({
      description:
        'SEC 8-K filings text providing parsed content from current report filings. 8-K forms report material events such as earnings, acquisitions, executive changes, and other significant corporate events.',
      operationId: 'get_stocks_filings_8-K_vX_text',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                next_url: 'https://api.massive.com/stocks/filings/8-K/vX/text?cursor=eyJsaW1pd...',
                request_id: 'a3f8b2c1d4e5f6g7',
                results: [
                  {
                    accession_number: '0000004962-25-000002',
                    cik: '0000004962',
                    filing_date: '2025-01-15',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/4962/0000004962-25-000002.txt',
                    form_type: '8-K',
                    items_text:
                      'Item 7.01\tRegulation FD Disclosure\n\nAmerican Express Company is hereby furnishing below delinquency and write-off statistics...',
                    ticker: 'AXP',
                  },
                  {
                    accession_number: '0000320193-25-000010',
                    cik: '0000320193',
                    filing_date: '2025-01-14',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/320193/0000320193-25-000010.txt',
                    form_type: '8-K',
                    items_text:
                      'Item 2.02\tResults of Operations and Financial Condition\n\nOn January 14, 2025, Apple Inc. announced financial results...',
                    ticker: 'AAPL',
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
                          .meta({
                            description: "SEC form type (e.g., '8-K', '8-K/A' for amendments).",
                          })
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/13-F',
    describeRoute({
      description:
        'SEC Form 13F filings data showing institutional investment manager holdings. Form 13F is required to be filed quarterly by institutional investment managers with at least $100 million in qualifying assets under management.',
      operationId: 'get_stocks_filings_vX_13-F',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url: 'https://api.massive.com/stocks/filings/vX/13-F?cursor=eyJsaW1pd...',
                request_id: 'a3f8b2c1d4e5f6g7',
                results: [
                  {
                    accession_number: '0000950123-24-011775',
                    cusip: '023135106',
                    file_number: '028-04545',
                    filer_cik: '0001067983',
                    filer_name: 'Berkshire Hathaway Inc',
                    filing_date: '2024-11-14',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/1067983/0000950123-24-011775.txt',
                    film_number: '241461756',
                    form_type: '13F-HR',
                    investment_discretion: 'DFND',
                    issuer_name: 'AMAZON COM INC',
                    market_value: 1439212920,
                    other_managers: ['Buffett Warren E'],
                    period: '2024-09-30',
                    put_call: null,
                    shares_or_principal_amount: 7724000,
                    shares_or_principal_type: 'SH',
                    title_of_class: 'COM',
                    voting_authority_none: 0,
                    voting_authority_shared: 0,
                    voting_authority_sole: 7724000,
                  },
                  {
                    accession_number: '0000950123-24-011775',
                    cusip: '025816109',
                    file_number: '028-04545',
                    filer_cik: '0001067983',
                    filer_name: 'Berkshire Hathaway Inc',
                    filing_date: '2024-11-14',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/1067983/0000950123-24-011775.txt',
                    film_number: '241461756',
                    form_type: '13F-HR',
                    investment_discretion: 'DFND',
                    issuer_name: 'AMERICAN EXPRESS CO',
                    market_value: 311864270,
                    other_managers: ['Buffett Warren E'],
                    period: '2024-09-30',
                    put_call: null,
                    shares_or_principal_amount: 1149942,
                    shares_or_principal_type: 'SH',
                    title_of_class: 'COM',
                    voting_authority_none: 0,
                    voting_authority_shared: 0,
                    voting_authority_sole: 1149942,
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
                          .meta({
                            description: 'The 13F-specific file number assigned to the filer.',
                          })
                          .exactOptional(),
                        filer_cik: z
                          .string()
                          .meta({
                            description:
                              'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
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
                          .meta({
                            description: 'Direct URL to the filing on the SEC EDGAR website.',
                          })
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
                            description:
                              'The quarter end date that the filing covers (formatted as YYYY-MM-DD).',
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
                            description:
                              "Description of the class of securities held (e.g., 'COM', 'CL A').",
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
        filer_cik: z.string().exactOptional(),
        'filer_cik.any_of': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/form-3',
    describeRoute({
      description:
        'SEC Form 3 filings reporting initial statements of beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) when they first acquire a position.',
      operationId: 'get_stocks_filings_vX_form-3',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                next_url: 'https://api.massive.com/stocks/filings/vX/form-3?cursor=eyJsaW1pd...',
                request_id: '047c7035a86042b1925118e5f68d81b0',
                results: [
                  {
                    accession_number: '0001628280-26-022046',
                    aff_10b5_one: null,
                    date_of_original_submission: null,
                    direct_or_indirect: 'D',
                    exercise_date: null,
                    exercise_price: null,
                    filing_date: '2026-03-30',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/1903508/0001628280-26-022046.txt',
                    footnotes: [
                      {
                        description:
                          'The options granted on May 17, 2022 vested 100% on the third anniversary of the grant date.',
                        id: 'F1',
                      },
                      {
                        description:
                          'The exercise price of the options granted on May 17, 2022 was GPB 8.85, or approximately $11.80 based on a GBP to USD exchange rate as of March 27, 2026 of 1.3336.',
                        id: 'F2',
                      },
                    ],
                    form_type: '3',
                    is_director: false,
                    is_officer: true,
                    is_other: false,
                    is_ten_percent_owner: false,
                    issuer_cik: '0001903508',
                    issuer_name: 'Public Policy Holding Company, Inc.',
                    nature_of_ownership: null,
                    not_subject_to_section_16: null,
                    officer_title: 'Chief Administrative Officer',
                    owner_cik: '0002125791',
                    owner_name: 'Mazzanti Matthew Ross',
                    period_of_report: '2026-03-20',
                    remarks: null,
                    security_title: 'Options',
                    security_type: 'derivative',
                    shares_owned: null,
                    tickers: ['PPHC'],
                    underlying_security_shares: 9000,
                    underlying_security_title: 'Common Stock, $0.001 par value',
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
                          .meta({
                            description: "Whether ownership is direct ('D') or indirect ('I').",
                          })
                          .exactOptional(),
                        exercise_date: z.iso
                          .date()
                          .meta({
                            description:
                              'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                          })
                          .exactOptional(),
                        exercise_price: z
                          .number()
                          .meta({
                            description:
                              'Exercise or conversion price of derivative securities in USD.',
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
                          .meta({
                            description: 'Direct URL to the filing on the SEC EDGAR website.',
                          })
                          .exactOptional(),
                        footnotes: z
                          .array(
                            z.object({
                              description: z.string().exactOptional(),
                              id: z.string().exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                          })
                          .exactOptional(),
                        form_type: z
                          .string()
                          .meta({
                            description:
                              "SEC form type ('3' for initial filing, '3/A' for amendments).",
                          })
                          .exactOptional(),
                        is_director: z
                          .boolean()
                          .meta({
                            description: 'Whether the reporting owner is a director of the issuer.',
                          })
                          .exactOptional(),
                        is_officer: z
                          .boolean()
                          .meta({
                            description: 'Whether the reporting owner is an officer of the issuer.',
                          })
                          .exactOptional(),
                        is_other: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the reporting owner has another relationship with the issuer.',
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
                            description:
                              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        issuer_name: z
                          .string()
                          .meta({
                            description: 'Name of the issuer company as reported in the filing.',
                          })
                          .exactOptional(),
                        nature_of_ownership: z
                          .string()
                          .meta({
                            description:
                              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
                          })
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
                          .meta({
                            description:
                              'Title of the officer, if the reporting owner is an officer.',
                          })
                          .exactOptional(),
                        owner_cik: z
                          .string()
                          .meta({
                            description:
                              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        owner_name: z
                          .string()
                          .meta({
                            description: 'Name of the reporting owner (individual or entity).',
                          })
                          .exactOptional(),
                        period_of_report: z.iso
                          .date()
                          .meta({
                            description:
                              'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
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
                          .meta({
                            description: "Type of security ('non-derivative' or 'derivative').",
                          })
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
                          .meta({
                            description: 'Number of underlying shares for derivative holdings.',
                          })
                          .exactOptional(),
                        underlying_security_title: z
                          .string()
                          .meta({
                            description:
                              'Title of the underlying security for derivative holdings.',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/form-4',
    describeRoute({
      description:
        'SEC Form 4 filings reporting changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within two business days of a transaction.',
      operationId: 'get_stocks_filings_vX_form-4',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url: 'https://api.massive.com/stocks/filings/vX/form-4?cursor=eyJsaW1pd...',
                request_id: '047c7035a86042b1925118e5f68d81b0',
                results: [
                  {
                    accession_number: '0002123147-26-000002',
                    aff_10b5_one: false,
                    date_of_original_submission: null,
                    deemed_execution_date: '2026-03-27',
                    direct_or_indirect: 'D',
                    equity_swap_involved: false,
                    exercise_date: '2026-03-27',
                    exercise_price: 88.167,
                    expiration_date: '2026-03-27',
                    filing_date: '2026-03-30',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/1469395/0002123147-26-000002.txt',
                    footnotes: [
                      {
                        description:
                          'These shares were acquired at a price of 4955 argentine pesos per share. For reporting purposes, the exercise price has been converted to US dollars based on the exchange rate reported by Banco de la Nacion Argentina for the date of the acquisition, which was 1405 argentine pesos per US dollar. Then multiplied by 25, the Par value or rate of common shares to one ADR.',
                        id: 'F1',
                      },
                    ],
                    form_type: '4',
                    is_director: false,
                    is_officer: true,
                    is_other: false,
                    is_ten_percent_owner: false,
                    issuer_cik: '0001469395',
                    issuer_name: 'Pampa Energy Inc.',
                    not_subject_to_section_16: false,
                    officer_title: 'Chief Financial Officer',
                    owner_cik: '0002123147',
                    owner_name: 'Zuberbuhler Adolfo Fernando',
                    period_of_report: '2026-03-27',
                    record_type: 'transaction',
                    security_title: 'Common Stock, $25 Par Value',
                    security_type: 'derivative',
                    shares_owned_following_transaction: 2759,
                    tickers: ['PAM'],
                    transaction_acquired_disposed: 'A',
                    transaction_code: 'A',
                    transaction_date: '2026-03-27',
                    transaction_price_per_share: 88.167,
                    transaction_shares: 12923,
                    transaction_timeliness: 'O',
                    transaction_value: 1139382.141,
                    underlying_security_shares: 12923,
                    underlying_security_title: 'PAMP',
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
                          .meta({
                            description: "Whether ownership is direct ('D') or indirect ('I').",
                          })
                          .exactOptional(),
                        equity_swap_involved: z
                          .boolean()
                          .meta({
                            description: 'Whether an equity swap was involved in the transaction.',
                          })
                          .exactOptional(),
                        exercise_date: z.iso
                          .date()
                          .meta({
                            description:
                              'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                          })
                          .exactOptional(),
                        exercise_price: z
                          .number()
                          .meta({
                            description:
                              'Exercise or conversion price of derivative securities in USD.',
                          })
                          .exactOptional(),
                        expiration_date: z.iso
                          .date()
                          .meta({
                            description:
                              'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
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
                          .meta({
                            description: 'Direct URL to the filing on the SEC EDGAR website.',
                          })
                          .exactOptional(),
                        footnotes: z
                          .array(
                            z.object({
                              description: z.string().exactOptional(),
                              id: z.string().exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
                          })
                          .exactOptional(),
                        form_type: z
                          .string()
                          .meta({
                            description:
                              "SEC form type ('4' for standard filing, '4/A' for amendments).",
                          })
                          .exactOptional(),
                        is_director: z
                          .boolean()
                          .meta({
                            description: 'Whether the reporting owner is a director of the issuer.',
                          })
                          .exactOptional(),
                        is_officer: z
                          .boolean()
                          .meta({
                            description: 'Whether the reporting owner is an officer of the issuer.',
                          })
                          .exactOptional(),
                        is_other: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the reporting owner has another relationship with the issuer.',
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
                            description:
                              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        issuer_name: z
                          .string()
                          .meta({
                            description: 'Name of the issuer company as reported in the filing.',
                          })
                          .exactOptional(),
                        nature_of_ownership: z
                          .string()
                          .meta({
                            description:
                              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
                          })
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
                          .meta({
                            description:
                              'Title of the officer, if the reporting owner is an officer.',
                          })
                          .exactOptional(),
                        owner_cik: z
                          .string()
                          .meta({
                            description:
                              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        owner_name: z
                          .string()
                          .meta({
                            description: 'Name of the reporting owner (individual or entity).',
                          })
                          .exactOptional(),
                        period_of_report: z.iso
                          .date()
                          .meta({
                            description:
                              'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
                          })
                          .exactOptional(),
                        record_type: z
                          .string()
                          .meta({
                            description:
                              "Type of record in the filing (e.g., 'transaction', 'holding').",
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
                          .meta({
                            description: "Type of security ('non-derivative' or 'derivative').",
                          })
                          .exactOptional(),
                        shares_owned_following_transaction: z
                          .number()
                          .meta({
                            description: 'Total shares beneficially owned after the transaction.',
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
                          .meta({
                            description: "Whether shares were acquired ('A') or disposed of ('D').",
                          })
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
                          .meta({
                            description: 'Date of the transaction (formatted as YYYY-MM-DD).',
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
                            description: "Timeliness of the filing: 'O' (on time) or 'L' (late).",
                          })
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
                          .meta({
                            description: 'Number of underlying shares for derivative transactions.',
                          })
                          .exactOptional(),
                        underlying_security_title: z
                          .string()
                          .meta({
                            description:
                              'Title of the underlying security for derivative transactions.',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/form-5',
    describeRoute({
      description:
        "SEC Form 5 filings: annual statements of changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within 45 days of the issuer's fiscal year end to report transactions that were exempt from or deferred from Form 4, and any Form 4 transactions that were not reported on time. A filing with several reporting owners has one row per owner for each transaction or holding.",
      operationId: 'get_stocks_filings_vX_form-5',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url: 'https://api.massive.com/stocks/filings/vX/form-5?cursor=eyJsaW1pd...',
                request_id: '047c7035a86042b1925118e5f68d81b0',
                results: [
                  {
                    accession_number: '0001045810-25-000070',
                    aff_10b5_one: false,
                    date_of_original_submission: '2025-03-12',
                    deemed_execution_date: null,
                    direct_or_indirect: 'I',
                    equity_swap_involved: false,
                    exercise_date: null,
                    exercise_price: null,
                    expiration_date: null,
                    filing_date: '2025-03-21',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/1045810/0001045810-25-000070.txt',
                    footnotes: [
                      {
                        description:
                          "Adjusted to reflect a ten-for-one forward split of the Issuer's common stock effective after market close on June 7, 2024.",
                        id: 'F1',
                      },
                    ],
                    form3_holdings_reported: false,
                    form4_transactions_reported: true,
                    form_type: '5/A',
                    is_director: true,
                    is_officer: false,
                    is_other: false,
                    is_ten_percent_owner: false,
                    issuer_cik: '0001045810',
                    issuer_name: 'NVIDIA CORP',
                    nature_of_ownership: 'The Welch-Drell 2009 Revocable Trust',
                    not_subject_to_section_16: false,
                    officer_title: null,
                    owner_cik: '0001636665',
                    owner_name: 'Drell Persis',
                    period_of_report: '2025-01-26',
                    record_type: 'transaction',
                    remarks:
                      'This amendment is being filed solely to add footnote 4 to reflect that the sales price of the June 14, 2024 transaction represents the weighted average sales price per share. This amended report does not report any new transactions or otherwise modify the transaction details that were previously reported.',
                    security_title: 'Common Stock',
                    security_type: 'non_derivative',
                    shares_owned_following_transaction: 212740,
                    tickers: ['NVDA'],
                    transaction_acquired_disposed: 'D',
                    transaction_code: 'S',
                    transaction_date: '2023-12-13',
                    transaction_form_type: '4',
                    transaction_price_per_share: 48.2582,
                    transaction_shares: 65000,
                    transaction_timeliness: 'L',
                    transaction_value: 3136783,
                    underlying_security_shares: null,
                    underlying_security_title: null,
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
                          .meta({
                            description: "Whether ownership is direct ('D') or indirect ('I').",
                          })
                          .exactOptional(),
                        equity_swap_involved: z
                          .boolean()
                          .meta({
                            description: 'Whether an equity swap was involved in the transaction.',
                          })
                          .exactOptional(),
                        exercise_date: z.iso
                          .date()
                          .meta({
                            description:
                              'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
                          })
                          .exactOptional(),
                        exercise_price: z
                          .number()
                          .meta({
                            description:
                              'Exercise or conversion price of derivative securities in USD.',
                          })
                          .exactOptional(),
                        expiration_date: z.iso
                          .date()
                          .meta({
                            description:
                              'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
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
                          .meta({
                            description: 'Direct URL to the filing on the SEC EDGAR website.',
                          })
                          .exactOptional(),
                        footnotes: z
                          .array(
                            z.object({
                              description: z.string().exactOptional(),
                              id: z.string().exactOptional(),
                            }),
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
                          .meta({
                            description:
                              "SEC form type ('5' for standard filing, '5/A' for amendments).",
                          })
                          .exactOptional(),
                        is_director: z
                          .boolean()
                          .meta({
                            description: 'Whether the reporting owner is a director of the issuer.',
                          })
                          .exactOptional(),
                        is_officer: z
                          .boolean()
                          .meta({
                            description: 'Whether the reporting owner is an officer of the issuer.',
                          })
                          .exactOptional(),
                        is_other: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the reporting owner has another relationship with the issuer.',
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
                            description:
                              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        issuer_name: z
                          .string()
                          .meta({
                            description: 'Name of the issuer company as reported in the filing.',
                          })
                          .exactOptional(),
                        nature_of_ownership: z
                          .string()
                          .meta({
                            description:
                              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
                          })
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
                          .meta({
                            description:
                              'Title of the officer, if the reporting owner is an officer.',
                          })
                          .exactOptional(),
                        owner_cik: z
                          .string()
                          .meta({
                            description:
                              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        owner_name: z
                          .string()
                          .meta({
                            description: 'Name of the reporting owner (individual or entity).',
                          })
                          .exactOptional(),
                        period_of_report: z.iso
                          .date()
                          .meta({
                            description:
                              'End of the fiscal year the filing covers (formatted as YYYY-MM-DD).',
                          })
                          .exactOptional(),
                        record_type: z
                          .string()
                          .meta({
                            description:
                              "Type of record in the filing ('transaction' or 'holding').",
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
                          .meta({
                            description: "Type of security ('non_derivative' or 'derivative').",
                          })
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
                          .meta({
                            description: "Whether shares were acquired ('A') or disposed of ('D').",
                          })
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
                            description:
                              'Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.',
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
                          .meta({
                            description: 'Number of underlying shares for derivative securities.',
                          })
                          .exactOptional(),
                        underlying_security_title: z
                          .string()
                          .meta({
                            description:
                              'Title of the underlying security for derivative securities.',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/index',
    describeRoute({
      description:
        'SEC EDGAR master index providing metadata for all SEC filings including form types, filing dates, and direct links to source documents.',
      operationId: 'get_stocks_filings_vX_index',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url: 'https://api.massive.com/stocks/filings/vX/index?cursor=eyJsaW1pd...',
                request_id: '1daccfd9794e482e96d104dee6ed432b',
                results: [
                  {
                    accession_number: '0000320193-25-000079',
                    cik: '0000320193',
                    filing_date: '2025-10-31',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/320193/0000320193-25-000079.txt',
                    form_type: '10-K',
                    issuer_name: 'Apple Inc.',
                    ticker: 'AAPL',
                  },
                  {
                    accession_number: '0000950170-25-010491',
                    cik: '0000789019',
                    filing_date: '2025-01-29',
                    filing_url:
                      'https://www.sec.gov/Archives/edgar/data/789019/0000950170-25-010491.txt',
                    form_type: '10-Q',
                    issuer_name: 'MICROSOFT CORP',
                    ticker: 'MSFT',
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
                        accession_number: z
                          .string()
                          .meta({
                            description:
                              "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
                          })
                          .exactOptional(),
                        cik: z
                          .string()
                          .meta({
                            description:
                              'SEC Central Index Key (CIK) identifying the filing entity.',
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
                          .meta({
                            description: 'Direct URL to the filing on the SEC EDGAR website.',
                          })
                          .exactOptional(),
                        form_type: z
                          .string()
                          .meta({
                            description:
                              "SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.).",
                          })
                          .exactOptional(),
                        issuer_name: z
                          .string()
                          .meta({
                            description: 'Name of the company or entity that submitted the filing.',
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({
                            description: 'Stock ticker symbol for the filing entity, if available.',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/risk-factors',
    describeRoute({
      description: "The risk factors identified in companies' 10K filings.",
      operationId: 'get_stocks_filings_vX_risk-factors',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'c7856101f86c20d855b0ea1c5a6d6efa',
                results: [
                  {
                    cik: '0001005101',
                    filing_date: '2025-09-19',
                    primary_category: 'financial_and_market',
                    secondary_category: 'credit_and_liquidity',
                    supporting_text:
                      'In addition to the net proceeds we received from our recent equity and debt financings, we may need to raise additional equity or debt financing to continue the development and marketing of our Fintech app, to fund ongoing operations, invest in acquisitions, and for working capital purposes. Our inability to raise such additional financing may limit our ability to continue the development of our Fintech app.',
                    tertiary_category: 'access_to_capital_and_financing',
                    ticker: 'MGLD',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/balance-sheets',
    describeRoute({
      description:
        "A comprehensive financial dataset containing quarterly and annual balance sheet data for public companies. Includes detailed asset, liability, and equity positions representing the company's financial position at specific points in time. Balance sheet data represents point-in-time snapshots rather than cumulative flows, showing what the company owns, owes, and shareholders' equity as of each period end date.",
      operationId: 'get_stocks_financials_v1_balance-sheets',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'd9f86384d43845a4a3d7b79098fb08dd',
                results: [
                  {
                    accounts_payable: 50374000000,
                    accrued_and_other_current_liabilities: 62499000000,
                    accumulated_other_comprehensive_income: -6369000000,
                    cash_and_equivalents: 36269000000,
                    cik: '0000320193',
                    common_stock: 89806000000,
                    debt_current: 19268000000,
                    deferred_revenue_current: 8979000000,
                    filing_date: '2025-08-01',
                    fiscal_quarter: 3,
                    fiscal_year: 2025,
                    inventories: 5925000000,
                    long_term_debt_and_capital_lease_obligations: 82430000000,
                    other_assets: 160496000000,
                    other_current_assets: 14359000000,
                    other_equity: 0,
                    other_noncurrent_liabilities: 42115000000,
                    period_end: '2025-06-28',
                    property_plant_equipment_net: 48508000000,
                    receivables: 46835000000,
                    retained_earnings_deficit: -17607000000,
                    tickers: ['AAPL'],
                    timeframe: 'quarterly',
                    total_assets: 331495000000,
                    total_current_assets: 103388000000,
                    total_current_liabilities: 141120000000,
                    total_equity: 65830000000,
                    total_equity_attributable_to_parent: 65830000000,
                    total_liabilities: 265665000000,
                    total_liabilities_and_equity: 331495000000,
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
                            description:
                              'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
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
                            description:
                              "Equity components not classified elsewhere in shareholders' equity.",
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
                            description:
                              'The reporting period type. Possible values include: quarterly, annual.',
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
                          .meta({
                            description:
                              'Sum of all liabilities expected to be settled within one year.',
                          })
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
      tags: ['financials'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('period_end.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/cash-flow-statements',
    describeRoute({
      description:
        'A comprehensive financial dataset containing quarterly, annual, and trailing twelve-month cash flow statement data for public companies. Includes detailed operating, investing, and financing cash flows with proper TTM calculations that sum all cash flow components over four quarters. TTM records are validated to ensure exactly four distinct quarters spanning 250-400 days for accurate trailing twelve-month cash flow analysis.',
      operationId: 'get_stocks_financials_v1_cash-flow-statements',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'd6d389ca03a0450d93c4ecb13ff26dae',
                results: [
                  {
                    cash_from_operating_activities_continuing_operations: 27867000000,
                    change_in_cash_and_equivalents: 8107000000,
                    change_in_other_operating_assets_and_liabilities_net: -2034000000,
                    cik: '0000320193',
                    depreciation_depletion_and_amortization: 2830000000,
                    dividends: -3945000000,
                    filing_date: '2025-08-01',
                    fiscal_quarter: 3,
                    fiscal_year: 2025,
                    long_term_debt_issuances_repayments: -1192000000,
                    net_cash_from_financing_activities: -24833000000,
                    net_cash_from_financing_activities_continuing_operations: -24833000000,
                    net_cash_from_investing_activities: 5073000000,
                    net_cash_from_investing_activities_continuing_operations: 5073000000,
                    net_cash_from_operating_activities: 27867000000,
                    net_income: 23434000000,
                    other_financing_activities: -23599000000,
                    other_investing_activities: 8535000000,
                    other_operating_activities: 3637000000,
                    period_end: '2025-06-28',
                    purchase_of_property_plant_and_equipment: -3462000000,
                    short_term_debt_issuances_repayments: 3903000000,
                    tickers: ['AAPL'],
                    timeframe: 'quarterly',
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
                            description:
                              'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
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
                            description:
                              'Net cash flows from issuing or repaying long-term debt obligations.',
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
                            description:
                              'The last date of the reporting period (formatted as YYYY-MM-DD).',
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
                            description:
                              'Net cash flows from issuing or repaying short-term debt obligations.',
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
      tags: ['financials'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('period_end.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/income-statements',
    describeRoute({
      description:
        'A comprehensive database of income statement financial data for public companies, including key metrics such as revenue, expenses, and net income for various reporting periods.',
      operationId: 'get_stocks_financials_v1_income-statements',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '5b3cc7c674b34fdd89034b74500bfab5',
                results: [
                  {
                    basic_earnings_per_share: 1.57,
                    basic_shares_outstanding: 14902886000,
                    cik: '0000320193',
                    consolidated_net_income_loss: 23434000000,
                    cost_of_revenue: 50318000000,
                    diluted_earnings_per_share: 1.57,
                    diluted_shares_outstanding: 14948179000,
                    ebitda: 31032000000,
                    filing_date: '2025-08-01',
                    fiscal_quarter: 3,
                    fiscal_year: 2025,
                    gross_profit: 43718000000,
                    income_before_income_taxes: 28031000000,
                    income_taxes: 4597000000,
                    net_income_loss_attributable_common_shareholders: 23434000000,
                    operating_income: 28202000000,
                    other_income_expense: -171000000,
                    other_operating_expenses: 0,
                    period_end: '2025-06-28',
                    research_development: 8866000000,
                    revenue: 94036000000,
                    selling_general_administrative: 6650000000,
                    tickers: ['AAPL'],
                    timeframe: 'quarterly',
                    total_operating_expenses: 15516000000,
                    total_other_income_expense: -171000000,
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
                            description:
                              'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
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
                            description:
                              'Income earned from interest-bearing investments and cash equivalents.',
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
                            description:
                              'Operating expenses not classified in the main expense categories.',
                          })
                          .exactOptional(),
                        period_end: z.iso
                          .date()
                          .meta({
                            description:
                              'The last date of the reporting period (formatted as YYYY-MM-DD).',
                          })
                          .exactOptional(),
                        preferred_stock_dividends_declared: z
                          .number()
                          .meta({
                            description: 'Dividends declared on preferred stock during the period.',
                          })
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
      tags: ['financials'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('period_end.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/ratios',
    describeRoute({
      description:
        "A comprehensive financial ratios dataset providing key valuation, profitability, liquidity, and leverage metrics for public companies. Combines data from income statements, balance sheets, and cash flow statements with daily stock prices to calculate ratios on a daily basis. Uses trailing twelve months (TTM) data for income/cash flow metrics and quarterly data for balance sheet items. Fundamental data updates are applied starting from each filing's period end date. Market cap calculations use point-in-time shares outstanding for historical accuracy.",
      operationId: 'get_stocks_financials_v1_ratios',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: '8f5374516fec4a819070e53609f47fab',
                results: [
                  {
                    average_volume: 47500000,
                    cash: 0.19,
                    cik: '320193',
                    current: 0.68,
                    date: '2024-09-19',
                    debt_to_equity: 1.52,
                    dividend_yield: 0.0044,
                    earnings_per_share: 6.57,
                    enterprise_value: 3555509835190,
                    ev_to_ebitda: 26.98,
                    ev_to_sales: 9.22,
                    free_cash_flow: 104339000000,
                    market_cap: 3479770835190,
                    price: 228.87,
                    price_to_book: 52.16,
                    price_to_cash_flow: 30.78,
                    price_to_earnings: 34.84,
                    price_to_free_cash_flow: 33.35,
                    price_to_sales: 9.02,
                    quick: 0.63,
                    return_on_assets: 0.3075,
                    return_on_equity: 1.5284,
                    ticker: 'AAPL',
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
                        ticker: z
                          .string()
                          .meta({ description: 'Stock ticker symbol for the company.' }),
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
      tags: ['financials'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/insiders/vX/activity',
    describeRoute({
      description:
        "Daily insider trading activity per issuer: open-market purchases and sales by directors, officers, and 10%+ shareholders, summed per issuer and transaction date from SEC Forms 4 and 5. Sum rows over a date range to build a rolling window of net insider buying or selling. Only purchases and sales of non-derivative securities count; grants, exercises, tax withholding, and gifts do not. Each transaction is counted once even when several reporting owners filed it jointly. Transactions replaced by a later amendment are excluded, and only transactions that could have been executed in the market are counted: the filed price is within 10% of the issuer's common-stock range on the transaction date, the size is at most 25% of the issuer's shares outstanding, and purchases are at most 10 times (sales 100 times) that day's consolidated volume. That excludes filer errors and bogus filings (an aggregate price entered as per-share, impossible share counts) and limits coverage to issuers with a listed common stock and a market price that day. A transaction reported by several affiliated entities, in one filing or several, is counted once. The underlying filings are available from the Form 4 and Form 5 endpoints.",
      operationId: 'get_stocks_insiders_vX_activity',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                next_url: 'https://api.massive.com/stocks/insiders/vX/activity?cursor=eyJsaW1pd...',
                request_id: '047c7035a86042b1925118e5f68d81b0',
                results: [
                  {
                    issuer_cik: '0001045810',
                    issuer_name: 'NVIDIA CORP',
                    last_filing_date: '2026-09-18',
                    net_shares: -34918,
                    net_value: -7648632.45,
                    planned_purchase_value: 0,
                    planned_sale_value: 7648632.45,
                    purchase_count: 0,
                    purchase_shares: 0,
                    purchase_value: 0,
                    purchaser_count: 0,
                    sale_count: 3,
                    sale_shares: 34918,
                    sale_value: 7648632.45,
                    seller_count: 1,
                    tickers: ['NVDA'],
                    transaction_date: '2026-09-17',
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
                        issuer_cik: z
                          .string()
                          .meta({
                            description:
                              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        issuer_name: z
                          .string()
                          .meta({
                            description: 'Name of the issuer company as reported in the filings.',
                          })
                          .exactOptional(),
                        last_filing_date: z.iso
                          .date()
                          .meta({
                            description:
                              'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
                          })
                          .exactOptional(),
                        net_shares: z
                          .number()
                          .meta({ description: 'Shares purchased minus shares sold.' }),
                        net_value: z
                          .number()
                          .meta({ description: 'Value purchased minus value sold in USD.' }),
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
                        purchase_value: z
                          .number()
                          .meta({ description: 'Value of shares purchased in USD.' }),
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
                        sale_value: z
                          .number()
                          .meta({ description: 'Value of shares sold in USD.' }),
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
                          .meta({
                            description: 'Date of the transactions (formatted as YYYY-MM-DD).',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('transaction_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/insiders/vX/holdings',
    describeRoute({
      description:
        "Insiders of each issuer: one row per reporting owner per issuer, from every SEC Form 3, 4, and 5 filing, with the shares they hold. Use it to see who the insiders of a company are and how much each owns, or to find the CIK of a director, officer, or 10%+ shareholder and then query the Form 4 endpoint by owner_cik for their filings across issuers. Name, roles, and title reflect the owner's most recent filing for that issuer. Share totals sum the latest reported balance of each of the owner's non-derivative positions (direct holdings and each trust, LLC, or family vehicle); see position_count and oldest_position_date for how fresh the sum is.",
      operationId: 'get_stocks_insiders_vX_holdings',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                next_url: 'https://api.massive.com/stocks/insiders/vX/holdings?cursor=eyJsaW1pd...',
                request_id: '047c7035a86042b1925118e5f68d81b0',
                results: [
                  {
                    filing_count: 94,
                    first_filing_date: '2013-10-09',
                    issuer_cik: '0001045810',
                    issuer_name: 'NVIDIA CORP',
                    last_filing_date: '2026-09-18',
                    officer_title: 'EVP & Chief Financial Officer',
                    oldest_position_date: '2021-09-15',
                    owner_cik: '0001588670',
                    owner_name: 'Kress Colette',
                    ownership_pct: 0.0198,
                    position_count: 11,
                    roles: ['officer'],
                    shares_owned: 4776533,
                    shares_owned_direct: 765103,
                    shares_owned_indirect: 4011430,
                    tickers: ['NVDA'],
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
                        filing_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'Number of Form 3, 4, and 5 filings by the owner for this issuer.',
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
                            description:
                              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
                          })
                          .exactOptional(),
                        issuer_name: z
                          .string()
                          .meta({
                            description:
                              'Name of the issuer company as reported in the most recent filing.',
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/taxonomies/vX/disclosures',
    describeRoute({
      description:
        'The complete list of 8-K disclosure classifications used in the 8-K disclosures endpoint.',
      operationId: 'get_stocks_taxonomies_vX_disclosures',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'a1b2c3d4e5f6a7b8c9d0e1f2',
                results: [
                  {
                    description:
                      'New CEO appointment with background, employment terms, and compensation.',
                    primary_category: 'leadership_and_governance',
                    secondary_category: 'executive_leadership',
                    taxonomy: '1.0',
                    tertiary_category: 'ceo_appointment',
                  },
                  {
                    description:
                      'Quarterly financial results including revenue, net income, EPS, and key operating metrics with management commentary.',
                    primary_category: 'financial_results',
                    secondary_category: 'earnings_and_performance',
                    taxonomy: '1.0',
                    tertiary_category: 'quarterly_earnings',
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
                            description:
                              "Taxonomy version that defines this classification (e.g., '1.0').",
                          }),
                        tertiary_category: z
                          .string()
                          .meta({ description: 'Most specific disclosure category.' })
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(200)
          .exactOptional(),
        sort: z.string().default('taxonomy.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/taxonomies/vX/risk-factors',
    describeRoute({
      description:
        'The complete list of risk factor classifications used in the risk factors endpoint.',
      operationId: 'get_stocks_taxonomies_vX_risk-factors',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'daac836f71724420b66011d55d88b30b',
                results: [
                  {
                    description:
                      'Risk from inadequate performance management systems, unclear accountability structures, or ineffective measurement and incentive systems that could affect employee performance, goal achievement, and organizational effectiveness.',
                    primary_category: 'Governance & Stakeholder',
                    secondary_category: 'Organizational & Management',
                    taxonomy: '1.0',
                    tertiary_category: 'Performance management and accountability',
                  },
                  {
                    description:
                      'Risk from requirements to monitor, document, and report on compliance with privacy and data protection regulations including risks from compliance program effectiveness, record-keeping requirements, and breach notification obligations.',
                    primary_category: 'Regulatory & Compliance',
                    secondary_category: 'Data & Privacy',
                    taxonomy: '1.0',
                    tertiary_category: 'Compliance monitoring and reporting',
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
                          .meta({
                            description: "Version identifier (e.g., '1.0', '1.1') for the taxonomy",
                          }),
                        tertiary_category: z
                          .string()
                          .meta({ description: 'Most specific risk classification' })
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
      tags: ['reference'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(200)
          .exactOptional(),
        sort: z.string().default('taxonomy.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/dividends',
    describeRoute({
      description:
        'Contains historical dividend payment records for US stocks with split-adjusted amounts and historical adjustment factors for price normalization.',
      operationId: 'get_stocks_v1_dividends',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 1,
                results: [
                  {
                    cash_amount: 0.26,
                    currency: 'USD',
                    declaration_date: '2025-07-31',
                    distribution_type: 'recurring',
                    ex_dividend_date: '2025-08-11',
                    frequency: 4,
                    historical_adjustment_factor: 0.997899,
                    id: 'Ed2c9da60abda1e3f0e99a43f6465863c137b671e1f5cd3f833d1fcb4f4eb27fe',
                    pay_date: '2025-08-14',
                    record_date: '2025-08-11',
                    split_adjusted_cash_amount: 0.26,
                    ticker: 'AAPL',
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
                        cash_amount: z
                          .number()
                          .meta({
                            description:
                              'Original dividend amount per share in the specified currency',
                          })
                          .exactOptional(),
                        currency: z
                          .string()
                          .meta({
                            description: 'Currency code for the dividend payment (e.g., USD, CAD)',
                          })
                          .exactOptional(),
                        declaration_date: z.iso
                          .date()
                          .meta({
                            description: 'Date when the company officially announced the dividend',
                          })
                          .exactOptional(),
                        distribution_type: z
                          .string()
                          .meta({
                            description:
                              "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
                          }),
                        ex_dividend_date: z.iso
                          .date()
                          .meta({
                            description:
                              'Date when the stock begins trading without the dividend value',
                          })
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
                          .meta({
                            description:
                              'Date when the dividend payment is distributed to shareholders',
                          })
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
                          .meta({
                            description: 'Stock symbol for the company issuing the dividend',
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
      tags: ['us_stocks_reference'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/exchanges',
    describeRoute({
      description:
        'US stock exchanges, trading venues, and reporting facilities including exchanges (NYSE, Nasdaq), Trade Reporting Facilities (TRF), Securities Information Processors (SIP), and OTC Reporting Facilities (ORF) for equity trading.',
      operationId: 'get_stocks_v1_exchanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                request_id: 1,
                results: [
                  {
                    id: '10',
                    locale: 'US',
                    mic: 'XNYS',
                    name: 'New York Stock Exchange',
                    operating_mic: 'XNYS',
                    participant_id: 'N',
                    type: 'exchange',
                    url: 'https://www.nyse.com',
                  },
                  {
                    id: '12',
                    locale: 'US',
                    mic: 'XNAS',
                    name: 'Nasdaq',
                    operating_mic: 'XNAS',
                    participant_id: 'T',
                    type: 'exchange',
                    url: 'https://www.nasdaq.com',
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
                              'Short acronym or abbreviation (may be null for some venues).',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description: 'Numeric identifier for the trading venue or exchange.',
                          }),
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
                          .meta({
                            description:
                              'Official website URL of the organization operating the venue.',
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
      tags: ['us_stocks_all'],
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
    '/stocks/v1/short-interest',
    describeRoute({
      description:
        'Comprehensive FINRA short interest data that tracks the short selling metrics for securities on a specific settlement date.',
      operationId: 'get_stocks_v1_short-interest',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    avg_daily_volume: 2340158,
                    days_to_cover: 1.67,
                    settlement_date: '2025-03-14',
                    short_interest: 3906231,
                    ticker: 'A',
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
      tags: ['reference'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/short-volume',
    describeRoute({
      description:
        'Contains short selling volume for different stock tickers, capturing total trading volume, short sale details, and breakdown by different trading platforms.',
      operationId: 'get_stocks_v1_short-volume',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    adf_short_volume: 0,
                    adf_short_volume_exempt: 0,
                    date: '2025-03-25',
                    exempt_volume: 1,
                    nasdaq_carteret_short_volume: 179943,
                    nasdaq_carteret_short_volume_exempt: 1,
                    nasdaq_chicago_short_volume: 1,
                    nasdaq_chicago_short_volume_exempt: 0,
                    non_exempt_volume: 181218,
                    nyse_short_volume: 1275,
                    nyse_short_volume_exempt: 0,
                    short_volume: 181219,
                    short_volume_ratio: 31.57,
                    ticker: 'A',
                    total_volume: 574084,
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
                          .meta({
                            description: 'Short volume reported via ADF that was marked as exempt.',
                          })
                          .exactOptional(),
                        date: z
                          .string()
                          .meta({
                            description:
                              'The date of trade activity reported in the format YYYY-MM-DD',
                          }),
                        exempt_volume: z
                          .number()
                          .meta({
                            description:
                              'Portion of short volume that was marked as exempt from regulation SHO.',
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
                          .meta({
                            description:
                              'Short volume from Nasdaq Carteret that was marked as exempt.',
                          })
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
                          .meta({
                            description:
                              'Short volume from Nasdaq Chicago that was marked as exempt.',
                          })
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
                            description:
                              'Short volume reported from NYSE facilities, excluding exempt volume.',
                          })
                          .exactOptional(),
                        nyse_short_volume_exempt: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'Short volume from NYSE facilities that was marked as exempt.',
                          })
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
      tags: ['reference'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/splits',
    describeRoute({
      description:
        'Contains historical stock split and reverse split events for US equities with historical adjustment factors for price normalization.',
      operationId: 'get_stocks_v1_splits',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 1,
                results: [
                  {
                    adjustment_type: 'forward_split',
                    execution_date: '2005-02-28',
                    historical_adjustment_factor: 0.017857,
                    id: 'E90a77bdf742661741ed7c8fc086415f0457c2816c45899d73aaa88bdc8ff6025',
                    split_from: 1,
                    split_to: 2,
                    ticker: 'AAPL',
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
                          .meta({
                            description: 'Stock symbol for the company that executed the split',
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
      tags: ['us_stocks_reference'],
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
        execution_date: z.string().exactOptional(),
        'execution_date.gt': z.string().exactOptional(),
        'execution_date.gte': z.string().exactOptional(),
        'execution_date.lt': z.string().exactOptional(),
        'execution_date.lte': z.string().exactOptional(),
        adjustment_type: z
          .enum(['forward_split', 'reverse_split', 'stock_dividend'])
          .exactOptional(),
        'adjustment_type.any_of': z
          .enum(['forward_split', 'reverse_split', 'stock_dividend'])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('execution_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/vX/float',
    describeRoute({
      description:
        'Contains free float data for US-listed securities, showing the most recent available number of shares available for public trading and the percentage of total shares outstanding.',
      operationId: 'get_stocks_vX_float',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 1,
                results: [
                  {
                    effective_date: '2025-11-01',
                    free_float: 15000000000,
                    free_float_percent: 98.5,
                    ticker: 'AAPL',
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
                        effective_date: z.iso
                          .date()
                          .meta({
                            description: 'The effective date of the free float measurement.',
                          })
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
      tags: ['reference'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
