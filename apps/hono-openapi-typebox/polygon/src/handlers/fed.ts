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

export const fedHandler = new Hono()
  .get(
    '/fed/v1/funding-conditions',
    describeRoute({
      description:
        'Daily U.S. money-market funding conditions from the Federal Reserve and the Federal Reserve Bank of New York, including the Federal Funds Effective Rate, SOFR, OBFR, tri-party general collateral repo rates, Treasury-collateralized overnight reverse repo and repo operation amounts, and commercial paper rates. One row per calendar day; daily federal-funds series generally populate calendar-day rows, while market-rate, volume, and commercial-paper series are generally published on business days and may be null on weekends or holidays.',
      operationId: 'get_fed_v1_funding-conditions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    date: '2025-06-02',
                    effective_fed_funds_rate: 4.33,
                    effective_fed_funds_volume: 98,
                    fed_funds_target_lower: 4.25,
                    fed_funds_target_upper: 4.5,
                    fed_overnight_repo_treasury_amount: 0,
                    fed_overnight_reverse_repo_treasury_amount: 214.5,
                    financial_commercial_paper_90d_rate: 4.35,
                    interest_on_reserve_balances: 4.4,
                    nonfinancial_commercial_paper_90d_rate: 4.34,
                    obfr_25th_percentile: 4.3,
                    obfr_75th_percentile: 4.33,
                    obfr_volume: 305,
                    overnight_bank_funding_rate: 4.32,
                    secured_overnight_financing_rate: 4.31,
                    sofr_25th_percentile: 4.28,
                    sofr_75th_percentile: 4.32,
                    sofr_volume: 2214,
                    tgcr_25th_percentile: 4.27,
                    tgcr_75th_percentile: 4.31,
                    tri_party_general_collateral_rate: 4.3,
                    tri_party_general_collateral_volume: 1876,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description: 'Calendar date of the observation (YYYY-MM-DD).',
                          }),
                        ),
                        effective_fed_funds_rate: Type.Optional(
                          Type.Number({
                            description:
                              'Federal Funds Effective Rate as a percentage (DFF series from FRED); published daily.',
                          }),
                        ),
                        effective_fed_funds_volume: Type.Optional(
                          Type.Number({
                            description:
                              'Total transaction volume underlying the effective federal funds rate calculation, in billions of U.S. dollars; reported on business days.',
                          }),
                        ),
                        fed_funds_target_lower: Type.Optional(
                          Type.Number({
                            description:
                              'Lower bound of the federal funds target range as a percentage (DFEDTARL series from FRED); posted every calendar day.',
                          }),
                        ),
                        fed_funds_target_upper: Type.Optional(
                          Type.Number({
                            description:
                              'Upper bound of the federal funds target range as a percentage (DFEDTARU series from FRED); posted every calendar day.',
                          }),
                        ),
                        fed_overnight_repo_treasury_amount: Type.Optional(
                          Type.Number({
                            description:
                              'NY Fed overnight repo operation amount against Treasury collateral, in billions of U.S. dollars (RPONTSYD series from FRED); reported on business days.',
                          }),
                        ),
                        fed_overnight_reverse_repo_treasury_amount: Type.Optional(
                          Type.Number({
                            description:
                              'NY Fed overnight reverse repo operation amount against Treasury collateral, in billions of U.S. dollars (RRPONTSYD series from FRED); reported on business days.',
                          }),
                        ),
                        financial_commercial_paper_90d_rate: Type.Optional(
                          Type.Number({
                            description:
                              '90-day AA financial commercial paper interest rate as a percentage, quoted on a discount basis (DCPF3M series from FRED); reported on business days, with occasional source-level gaps.',
                          }),
                        ),
                        interest_on_reserve_balances: Type.Optional(
                          Type.Number({
                            description:
                              'Interest rate paid on reserve balances as a percentage (IORB series from FRED); posted every calendar day.',
                          }),
                        ),
                        nonfinancial_commercial_paper_90d_rate: Type.Optional(
                          Type.Number({
                            description:
                              '90-day AA nonfinancial commercial paper interest rate as a percentage, quoted on a discount basis (DCPN3M series from FRED); reported on business days, with occasional source-level gaps.',
                          }),
                        ),
                        obfr_25th_percentile: Type.Optional(
                          Type.Number({
                            description:
                              '25th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
                          }),
                        ),
                        obfr_75th_percentile: Type.Optional(
                          Type.Number({
                            description:
                              '75th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
                          }),
                        ),
                        obfr_volume: Type.Optional(
                          Type.Number({
                            description:
                              'Total transaction volume underlying the OBFR calculation, in billions of U.S. dollars; reported on business days.',
                          }),
                        ),
                        overnight_bank_funding_rate: Type.Optional(
                          Type.Number({
                            description:
                              'Overnight Bank Funding Rate (OBFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
                          }),
                        ),
                        secured_overnight_financing_rate: Type.Optional(
                          Type.Number({
                            description:
                              'Secured Overnight Financing Rate (SOFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
                          }),
                        ),
                        sofr_25th_percentile: Type.Optional(
                          Type.Number({
                            description:
                              '25th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
                          }),
                        ),
                        sofr_75th_percentile: Type.Optional(
                          Type.Number({
                            description:
                              '75th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
                          }),
                        ),
                        sofr_volume: Type.Optional(
                          Type.Number({
                            description:
                              'Total transaction volume underlying the SOFR calculation, in billions of U.S. dollars; reported on business days.',
                          }),
                        ),
                        tgcr_25th_percentile: Type.Optional(
                          Type.Number({
                            description:
                              '25th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
                          }),
                        ),
                        tgcr_75th_percentile: Type.Optional(
                          Type.Number({
                            description:
                              '75th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
                          }),
                        ),
                        tri_party_general_collateral_rate: Type.Optional(
                          Type.Number({
                            description:
                              'Tri-Party General Collateral Rate (TGCR) as a percentage; published by the Federal Reserve Bank of New York as a repo reference rate and reported on business days.',
                          }),
                        ),
                        tri_party_general_collateral_volume: Type.Optional(
                          Type.Number({
                            description:
                              'Total transaction volume underlying the TGCR calculation, in billions of U.S. dollars; reported on business days.',
                          }),
                        ),
                      }),
                      { description: 'The results for this request.' },
                    ),
                    status: Type.Literal('OK', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Type.Literal('ERROR', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['fed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String()),
          'date.gt': Type.Optional(Type.String()),
          'date.gte': Type.Optional(Type.String()),
          'date.lt': Type.Optional(Type.String()),
          'date.lte': Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'date.asc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/inflation',
    describeRoute({
      description:
        'A table tracking inflation and price indices, including Consumer Price Index (CPI) and Personal Consumption Expenditures (PCE) metrics over time.',
      operationId: 'get_fed_v1_inflation',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    cpi: 310.45,
                    cpi_core: 320.1,
                    cpi_year_over_year: 3.18,
                    date: '2025-06-01',
                    pce: 132.73,
                    pce_core: 131.9,
                    pce_spending: 20345.6,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        cpi: Type.Optional(
                          Type.Number({
                            description:
                              'Consumer Price Index (CPI) for All Urban Consumers — a standard measure of headline inflation based on a fixed basket of goods and services, not seasonally adjusted.',
                          }),
                        ),
                        cpi_core: Type.Optional(
                          Type.Number({
                            description:
                              'Core Consumer Price Index — the CPI excluding food and energy, used to understand underlying inflation trends without short-term volatility.',
                          }),
                        ),
                        cpi_year_over_year: Type.Optional(
                          Type.Number({
                            description:
                              'Year-over-year percentage change in the headline CPI — the most commonly cited inflation rate in public discourse and economic policy.',
                          }),
                        ),
                        date: Type.Optional(
                          Type.String({
                            description: 'Calendar date of the observation (YYYY‑MM‑DD).',
                          }),
                        ),
                        pce: Type.Optional(
                          Type.Number({
                            description:
                              'Personal Consumption Expenditures (PCE) Price Index — a broader measure of inflation used by the Federal Reserve, reflecting actual consumer spending patterns and updated basket weights.',
                          }),
                        ),
                        pce_core: Type.Optional(
                          Type.Number({
                            description:
                              "Core PCE Price Index — excludes food and energy prices from the PCE index, and is the Fed's preferred measure of underlying inflation.",
                          }),
                        ),
                        pce_spending: Type.Optional(
                          Type.Number({
                            description:
                              'Nominal Personal Consumption Expenditures — total dollar value of consumer spending in the U.S. economy, reported in billions of dollars and not adjusted for inflation.',
                          }),
                        ),
                      }),
                      { description: 'The results for this request.' },
                    ),
                    status: Type.Literal('OK', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Type.Literal('ERROR', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['fed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String()),
          'date.any_of': Type.Optional(Type.String()),
          'date.gt': Type.Optional(Type.String()),
          'date.gte': Type.Optional(Type.String()),
          'date.lt': Type.Optional(Type.String()),
          'date.lte': Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'date.asc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/inflation-expectations',
    describeRoute({
      description:
        'A table tracking inflation expectations from both market-based and economic model perspectives across different time horizons.',
      operationId: 'get_fed_v1_inflation-expectations',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    date: '2025-06-17',
                    forward_years_5_to_10: 2.6,
                    market_10_year: 2.36,
                    market_5_year: 2.12,
                    model_10_year: 2.95,
                    model_1_year: 2.85,
                    model_30_year: 3,
                    model_5_year: 2.91,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        date: Type.Optional(
                          Type.String({
                            description: 'Calendar date of the observation (YYYY‑MM‑DD).',
                          }),
                        ),
                        forward_years_5_to_10: Type.Optional(
                          Type.Number({
                            description:
                              "5-Year, 5-Year Forward Inflation Expectation Rate — the market's expectation of average annual inflation for the 5-year period beginning 5 years from now, based on the spread between forward nominal and real yields.",
                          }),
                        ),
                        market_10_year: Type.Optional(
                          Type.Number({
                            description:
                              "10-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 10 years, based on the spread between 10-year nominal Treasury yields and 10-year TIPS yields.",
                          }),
                        ),
                        market_5_year: Type.Optional(
                          Type.Number({
                            description:
                              "5-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 5 years, based on the spread between 5-year nominal Treasury yields and 5-year TIPS yields.",
                          }),
                        ),
                        model_10_year: Type.Optional(
                          Type.Number({
                            description:
                              'The Cleveland Fed’s 10-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                          }),
                        ),
                        model_1_year: Type.Optional(
                          Type.Number({
                            description:
                              'The Cleveland Fed’s 1-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                          }),
                        ),
                        model_30_year: Type.Optional(
                          Type.Number({
                            description:
                              'The Cleveland Fed’s 30-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                          }),
                        ),
                        model_5_year: Type.Optional(
                          Type.Number({
                            description:
                              'The Cleveland Fed’s 5-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                          }),
                        ),
                      }),
                      { description: 'The results for this request.' },
                    ),
                    status: Type.Literal('OK', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Type.Literal('ERROR', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['fed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String()),
          'date.any_of': Type.Optional(Type.String()),
          'date.gt': Type.Optional(Type.String()),
          'date.gte': Type.Optional(Type.String()),
          'date.lt': Type.Optional(Type.String()),
          'date.lte': Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'date.asc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/labor-market',
    describeRoute({
      description:
        'Labor market indicators from the Federal Reserve, including unemployment rate, labor force participation, average hourly earnings, and job openings data.',
      operationId: 'get_fed_v1_labor-market',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    avg_hourly_earnings: 35.06,
                    date: '2024-12-01',
                    job_openings: 8098,
                    labor_force_participation_rate: 62.5,
                    unemployment_rate: 4.2,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        avg_hourly_earnings: Type.Optional(
                          Type.Number({
                            description:
                              'Average hourly earnings of all employees on private nonfarm payrolls in USD (CES0500000003 series from FRED).',
                          }),
                        ),
                        date: Type.Optional(
                          Type.String({
                            description: 'Calendar date of the observation (YYYY-MM-DD).',
                          }),
                        ),
                        job_openings: Type.Optional(
                          Type.Number({
                            description:
                              'Total nonfarm job openings in thousands (JTSJOL series from FRED).',
                          }),
                        ),
                        labor_force_participation_rate: Type.Optional(
                          Type.Number({
                            description:
                              'Civilian labor force participation rate as a percentage of the civilian noninstitutional population (CIVPART series from FRED).',
                          }),
                        ),
                        unemployment_rate: Type.Optional(
                          Type.Number({
                            description:
                              'Civilian unemployment rate as a percentage of the labor force (UNRATE series from FRED).',
                          }),
                        ),
                      }),
                      { description: 'The results for this request.' },
                    ),
                    status: Type.Literal('OK', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Type.Literal('ERROR', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['fed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String()),
          'date.any_of': Type.Optional(Type.String()),
          'date.gt': Type.Optional(Type.String()),
          'date.gte': Type.Optional(Type.String()),
          'date.lt': Type.Optional(Type.String()),
          'date.lte': Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'date.asc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/treasury-yields',
    describeRoute({
      description:
        'A record of U.S. Treasury bond yields across various maturity periods, tracking historical interest rates from short-term to long-term government securities.',
      operationId: 'get_fed_v1_treasury-yields',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    date: '1962-01-02',
                    yield_10_year: 4.06,
                    yield_1_year: 3.22,
                    yield_5_year: 3.88,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        date: Type.Optional(
                          Type.String({
                            description: 'Calendar date of the yield observation (YYYY-MM-DD).',
                          }),
                        ),
                        yield_10_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_1_month: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 1-Month Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_1_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 1-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_20_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 20-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_2_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_30_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 30-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_3_month: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 3-Month Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_3_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 3-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_5_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 5-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_6_month: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 6-Month Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                        yield_7_year: Type.Optional(
                          Type.Number({
                            description:
                              'Market Yield on U.S. Treasury Securities at 7-Year Constant Maturity, Quoted on an Investment Basis',
                          }),
                        ),
                      }),
                      { description: 'The results for this request.' },
                    ),
                    status: Type.Literal('OK', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Type.Literal('ERROR', {
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['fed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String()),
          'date.any_of': Type.Optional(Type.String()),
          'date.gt': Type.Optional(Type.String()),
          'date.gte': Type.Optional(Type.String()),
          'date.lt': Type.Optional(Type.String()),
          'date.lte': Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'date.asc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
