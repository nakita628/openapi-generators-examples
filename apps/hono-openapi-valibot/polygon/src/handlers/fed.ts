import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('If present, this value can be used to fetch the next page.'),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          date: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description('Calendar date of the observation (YYYY-MM-DD).'),
                          ),
                          effective_fed_funds_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Federal Funds Effective Rate as a percentage (DFF series from FRED); published daily.',
                            ),
                          ),
                          effective_fed_funds_volume: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Total transaction volume underlying the effective federal funds rate calculation, in billions of U.S. dollars; reported on business days.',
                            ),
                          ),
                          fed_funds_target_lower: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Lower bound of the federal funds target range as a percentage (DFEDTARL series from FRED); posted every calendar day.',
                            ),
                          ),
                          fed_funds_target_upper: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Upper bound of the federal funds target range as a percentage (DFEDTARU series from FRED); posted every calendar day.',
                            ),
                          ),
                          fed_overnight_repo_treasury_amount: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'NY Fed overnight repo operation amount against Treasury collateral, in billions of U.S. dollars (RPONTSYD series from FRED); reported on business days.',
                            ),
                          ),
                          fed_overnight_reverse_repo_treasury_amount: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'NY Fed overnight reverse repo operation amount against Treasury collateral, in billions of U.S. dollars (RRPONTSYD series from FRED); reported on business days.',
                            ),
                          ),
                          financial_commercial_paper_90d_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '90-day AA financial commercial paper interest rate as a percentage, quoted on a discount basis (DCPF3M series from FRED); reported on business days, with occasional source-level gaps.',
                            ),
                          ),
                          interest_on_reserve_balances: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Interest rate paid on reserve balances as a percentage (IORB series from FRED); posted every calendar day.',
                            ),
                          ),
                          nonfinancial_commercial_paper_90d_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '90-day AA nonfinancial commercial paper interest rate as a percentage, quoted on a discount basis (DCPN3M series from FRED); reported on business days, with occasional source-level gaps.',
                            ),
                          ),
                          obfr_25th_percentile: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '25th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
                            ),
                          ),
                          obfr_75th_percentile: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '75th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
                            ),
                          ),
                          obfr_volume: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Total transaction volume underlying the OBFR calculation, in billions of U.S. dollars; reported on business days.',
                            ),
                          ),
                          overnight_bank_funding_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Overnight Bank Funding Rate (OBFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
                            ),
                          ),
                          secured_overnight_financing_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Secured Overnight Financing Rate (SOFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
                            ),
                          ),
                          sofr_25th_percentile: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '25th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
                            ),
                          ),
                          sofr_75th_percentile: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '75th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
                            ),
                          ),
                          sofr_volume: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Total transaction volume underlying the SOFR calculation, in billions of U.S. dollars; reported on business days.',
                            ),
                          ),
                          tgcr_25th_percentile: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '25th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
                            ),
                          ),
                          tgcr_75th_percentile: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              '75th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
                            ),
                          ),
                          tri_party_general_collateral_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Tri-Party General Collateral Rate (TGCR) as a percentage; published by the Federal Reserve Bank of New York as a repo reference rate and reported on business days.',
                            ),
                          ),
                          tri_party_general_collateral_volume: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Total transaction volume underlying the TGCR calculation, in billions of U.S. dollars; reported on business days.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('The results for this request.'),
                  ),
                  status: v.pipe(
                    v.literal('OK'),
                    v.description("The status of this request's response."),
                  ),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('A message describing the source of the error.'),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  status: v.pipe(
                    v.literal('ERROR'),
                    v.description("The status of this request's response."),
                  ),
                }),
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
      v.object({
        date: v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.asc'),
      }),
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
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('If present, this value can be used to fetch the next page.'),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          cpi: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Consumer Price Index (CPI) for All Urban Consumers — a standard measure of headline inflation based on a fixed basket of goods and services, not seasonally adjusted.',
                            ),
                          ),
                          cpi_core: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Core Consumer Price Index — the CPI excluding food and energy, used to understand underlying inflation trends without short-term volatility.',
                            ),
                          ),
                          cpi_year_over_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Year-over-year percentage change in the headline CPI — the most commonly cited inflation rate in public discourse and economic policy.',
                            ),
                          ),
                          date: v.pipe(
                            v.string(),
                            v.description('Calendar date of the observation (YYYY‑MM‑DD).'),
                          ),
                          pce: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Personal Consumption Expenditures (PCE) Price Index — a broader measure of inflation used by the Federal Reserve, reflecting actual consumer spending patterns and updated basket weights.',
                            ),
                          ),
                          pce_core: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              "Core PCE Price Index — excludes food and energy prices from the PCE index, and is the Fed's preferred measure of underlying inflation.",
                            ),
                          ),
                          pce_spending: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Nominal Personal Consumption Expenditures — total dollar value of consumer spending in the U.S. economy, reported in billions of dollars and not adjusted for inflation.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('The results for this request.'),
                  ),
                  status: v.pipe(
                    v.literal('OK'),
                    v.description("The status of this request's response."),
                  ),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('A message describing the source of the error.'),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  status: v.pipe(
                    v.literal('ERROR'),
                    v.description("The status of this request's response."),
                  ),
                }),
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
      v.object({
        date: v.optional(v.string()),
        'date.any_of': v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.asc'),
      }),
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
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('If present, this value can be used to fetch the next page.'),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          date: v.pipe(
                            v.string(),
                            v.description('Calendar date of the observation (YYYY‑MM‑DD).'),
                          ),
                          forward_years_5_to_10: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              "5-Year, 5-Year Forward Inflation Expectation Rate — the market's expectation of average annual inflation for the 5-year period beginning 5 years from now, based on the spread between forward nominal and real yields.",
                            ),
                          ),
                          market_10_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              "10-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 10 years, based on the spread between 10-year nominal Treasury yields and 10-year TIPS yields.",
                            ),
                          ),
                          market_5_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              "5-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 5 years, based on the spread between 5-year nominal Treasury yields and 5-year TIPS yields.",
                            ),
                          ),
                          model_10_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Cleveland Fed’s 10-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                            ),
                          ),
                          model_1_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Cleveland Fed’s 1-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                            ),
                          ),
                          model_30_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Cleveland Fed’s 30-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                            ),
                          ),
                          model_5_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The Cleveland Fed’s 5-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('The results for this request.'),
                  ),
                  status: v.pipe(
                    v.literal('OK'),
                    v.description("The status of this request's response."),
                  ),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('A message describing the source of the error.'),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  status: v.pipe(
                    v.literal('ERROR'),
                    v.description("The status of this request's response."),
                  ),
                }),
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
      v.object({
        date: v.optional(v.string()),
        'date.any_of': v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.asc'),
      }),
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
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('If present, this value can be used to fetch the next page.'),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          avg_hourly_earnings: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Average hourly earnings of all employees on private nonfarm payrolls in USD (CES0500000003 series from FRED).',
                            ),
                          ),
                          date: v.pipe(
                            v.string(),
                            v.description('Calendar date of the observation (YYYY-MM-DD).'),
                          ),
                          job_openings: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Total nonfarm job openings in thousands (JTSJOL series from FRED).',
                            ),
                          ),
                          labor_force_participation_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Civilian labor force participation rate as a percentage of the civilian noninstitutional population (CIVPART series from FRED).',
                            ),
                          ),
                          unemployment_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Civilian unemployment rate as a percentage of the labor force (UNRATE series from FRED).',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('The results for this request.'),
                  ),
                  status: v.pipe(
                    v.literal('OK'),
                    v.description("The status of this request's response."),
                  ),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('A message describing the source of the error.'),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  status: v.pipe(
                    v.literal('ERROR'),
                    v.description("The status of this request's response."),
                  ),
                }),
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
      v.object({
        date: v.optional(v.string()),
        'date.any_of': v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.asc'),
      }),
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
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('If present, this value can be used to fetch the next page.'),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          date: v.pipe(
                            v.string(),
                            v.description('Calendar date of the yield observation (YYYY-MM-DD).'),
                          ),
                          yield_10_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_1_month: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 1-Month Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_1_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 1-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_20_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 20-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_2_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_30_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 30-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_3_month: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 3-Month Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_3_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 3-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_5_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 5-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_6_month: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 6-Month Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                          yield_7_year: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Market Yield on U.S. Treasury Securities at 7-Year Constant Maturity, Quoted on an Investment Basis',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('The results for this request.'),
                  ),
                  status: v.pipe(
                    v.literal('OK'),
                    v.description("The status of this request's response."),
                  ),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('A message describing the source of the error.'),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  status: v.pipe(
                    v.literal('ERROR'),
                    v.description("The status of this request's response."),
                  ),
                }),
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
      v.object({
        date: v.optional(v.string()),
        'date.any_of': v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
