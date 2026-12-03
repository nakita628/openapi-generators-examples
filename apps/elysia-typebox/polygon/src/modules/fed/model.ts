import { t, type UnwrapSchema } from 'elysia'

export const FedModel = {
  getFedV1FundingConditionsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.asc' })),
  }),
  getFedV1FundingConditionsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        date: t.Optional(t.Date({ description: 'Calendar date of the observation (YYYY-MM-DD).' })),
        effective_fed_funds_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Federal Funds Effective Rate as a percentage (DFF series from FRED); published daily.',
          }),
        ),
        effective_fed_funds_volume: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Total transaction volume underlying the effective federal funds rate calculation, in billions of U.S. dollars; reported on business days.',
          }),
        ),
        fed_funds_target_lower: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Lower bound of the federal funds target range as a percentage (DFEDTARL series from FRED); posted every calendar day.',
          }),
        ),
        fed_funds_target_upper: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Upper bound of the federal funds target range as a percentage (DFEDTARU series from FRED); posted every calendar day.',
          }),
        ),
        fed_overnight_repo_treasury_amount: t.Optional(
          t.Number({
            format: 'float',
            description:
              'NY Fed overnight repo operation amount against Treasury collateral, in billions of U.S. dollars (RPONTSYD series from FRED); reported on business days.',
          }),
        ),
        fed_overnight_reverse_repo_treasury_amount: t.Optional(
          t.Number({
            format: 'float',
            description:
              'NY Fed overnight reverse repo operation amount against Treasury collateral, in billions of U.S. dollars (RRPONTSYD series from FRED); reported on business days.',
          }),
        ),
        financial_commercial_paper_90d_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              '90-day AA financial commercial paper interest rate as a percentage, quoted on a discount basis (DCPF3M series from FRED); reported on business days, with occasional source-level gaps.',
          }),
        ),
        interest_on_reserve_balances: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Interest rate paid on reserve balances as a percentage (IORB series from FRED); posted every calendar day.',
          }),
        ),
        nonfinancial_commercial_paper_90d_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              '90-day AA nonfinancial commercial paper interest rate as a percentage, quoted on a discount basis (DCPN3M series from FRED); reported on business days, with occasional source-level gaps.',
          }),
        ),
        obfr_25th_percentile: t.Optional(
          t.Number({
            format: 'float',
            description:
              '25th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
          }),
        ),
        obfr_75th_percentile: t.Optional(
          t.Number({
            format: 'float',
            description:
              '75th percentile transaction rate of the OBFR distribution as a percentage; posted on business days.',
          }),
        ),
        obfr_volume: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Total transaction volume underlying the OBFR calculation, in billions of U.S. dollars; reported on business days.',
          }),
        ),
        overnight_bank_funding_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Overnight Bank Funding Rate (OBFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
          }),
        ),
        secured_overnight_financing_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Secured Overnight Financing Rate (SOFR) as a percentage; published by the Federal Reserve Bank of New York and reported on business days.',
          }),
        ),
        sofr_25th_percentile: t.Optional(
          t.Number({
            format: 'float',
            description:
              '25th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
          }),
        ),
        sofr_75th_percentile: t.Optional(
          t.Number({
            format: 'float',
            description:
              '75th percentile transaction rate of the SOFR distribution as a percentage; posted on business days.',
          }),
        ),
        sofr_volume: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Total transaction volume underlying the SOFR calculation, in billions of U.S. dollars; reported on business days.',
          }),
        ),
        tgcr_25th_percentile: t.Optional(
          t.Number({
            format: 'float',
            description:
              '25th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
          }),
        ),
        tgcr_75th_percentile: t.Optional(
          t.Number({
            format: 'float',
            description:
              '75th percentile transaction rate of the TGCR distribution as a percentage; posted on business days.',
          }),
        ),
        tri_party_general_collateral_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Tri-Party General Collateral Rate (TGCR) as a percentage; published by the Federal Reserve Bank of New York as a repo reference rate and reported on business days.',
          }),
        ),
        tri_party_general_collateral_volume: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Total transaction volume underlying the TGCR calculation, in billions of U.S. dollars; reported on business days.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getFedV1FundingConditionsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_fed_v1_inflationQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.asc' })),
  }),
  get_fed_v1_inflationResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        cpi: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Consumer Price Index (CPI) for All Urban Consumers — a standard measure of headline inflation based on a fixed basket of goods and services, not seasonally adjusted.',
          }),
        ),
        cpi_core: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Core Consumer Price Index — the CPI excluding food and energy, used to understand underlying inflation trends without short-term volatility.',
          }),
        ),
        cpi_year_over_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Year-over-year percentage change in the headline CPI — the most commonly cited inflation rate in public discourse and economic policy.',
          }),
        ),
        date: t.Optional(
          t.String({ description: 'Calendar date of the observation (YYYY‑MM‑DD).' }),
        ),
        pce: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Personal Consumption Expenditures (PCE) Price Index — a broader measure of inflation used by the Federal Reserve, reflecting actual consumer spending patterns and updated basket weights.',
          }),
        ),
        pce_core: t.Optional(
          t.Number({
            format: 'float',
            description:
              "Core PCE Price Index — excludes food and energy prices from the PCE index, and is the Fed's preferred measure of underlying inflation.",
          }),
        ),
        pce_spending: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Nominal Personal Consumption Expenditures — total dollar value of consumer spending in the U.S. economy, reported in billions of dollars and not adjusted for inflation.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_fed_v1_inflationResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getFedV1InflationExpectationsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.asc' })),
  }),
  getFedV1InflationExpectationsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        date: t.Optional(
          t.String({ description: 'Calendar date of the observation (YYYY‑MM‑DD).' }),
        ),
        forward_years_5_to_10: t.Optional(
          t.Number({
            format: 'float',
            description:
              "5-Year, 5-Year Forward Inflation Expectation Rate — the market's expectation of average annual inflation for the 5-year period beginning 5 years from now, based on the spread between forward nominal and real yields.",
          }),
        ),
        market_10_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              "10-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 10 years, based on the spread between 10-year nominal Treasury yields and 10-year TIPS yields.",
          }),
        ),
        market_5_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              "5-Year Breakeven Inflation Rate — the market's expectation of average annual inflation over the next 5 years, based on the spread between 5-year nominal Treasury yields and 5-year TIPS yields.",
          }),
        ),
        model_10_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'The Cleveland Fed’s 10-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
          }),
        ),
        model_1_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'The Cleveland Fed’s 1-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
          }),
        ),
        model_30_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'The Cleveland Fed’s 30-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
          }),
        ),
        model_5_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'The Cleveland Fed’s 5-year inflation expectations data estimated expected inflation, risk premiums, and the real interest rate using a model based on Treasury yields, inflation data, swaps, and surveys.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getFedV1InflationExpectationsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getFedV1LaborMarketQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.asc' })),
  }),
  getFedV1LaborMarketResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        avg_hourly_earnings: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Average hourly earnings of all employees on private nonfarm payrolls in USD (CES0500000003 series from FRED).',
          }),
        ),
        date: t.Optional(
          t.String({ description: 'Calendar date of the observation (YYYY-MM-DD).' }),
        ),
        job_openings: t.Optional(
          t.Number({
            format: 'float',
            description: 'Total nonfarm job openings in thousands (JTSJOL series from FRED).',
          }),
        ),
        labor_force_participation_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Civilian labor force participation rate as a percentage of the civilian noninstitutional population (CIVPART series from FRED).',
          }),
        ),
        unemployment_rate: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Civilian unemployment rate as a percentage of the labor force (UNRATE series from FRED).',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getFedV1LaborMarketResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getFedV1TreasuryYieldsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.asc' })),
  }),
  getFedV1TreasuryYieldsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        date: t.Optional(
          t.String({ description: 'Calendar date of the yield observation (YYYY-MM-DD).' }),
        ),
        yield_10_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_1_month: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 1-Month Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_1_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 1-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_20_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 20-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_2_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_30_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 30-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_3_month: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 3-Month Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_3_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 3-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_5_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 5-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_6_month: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 6-Month Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
        yield_7_year: t.Optional(
          t.Number({
            format: 'float',
            description:
              'Market Yield on U.S. Treasury Securities at 7-Year Constant Maturity, Quoted on an Investment Basis',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getFedV1TreasuryYieldsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type FedModel = { [k in keyof typeof FedModel]: UnwrapSchema<(typeof FedModel)[k]> }
