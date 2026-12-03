import { t, type UnwrapSchema } from 'elysia'

export const EtfGlobalModel = {
  getEtfGlobalV1AnalyticsQuery: t.Object({
    composite_ticker: t.Optional(t.String()),
    'composite_ticker.any_of': t.Optional(t.String()),
    'composite_ticker.gt': t.Optional(t.String()),
    'composite_ticker.gte': t.Optional(t.String()),
    'composite_ticker.lt': t.Optional(t.String()),
    'composite_ticker.lte': t.Optional(t.String()),
    processed_date: t.Optional(t.String()),
    'processed_date.gt': t.Optional(t.String()),
    'processed_date.gte': t.Optional(t.String()),
    'processed_date.lt': t.Optional(t.String()),
    'processed_date.lte': t.Optional(t.String()),
    effective_date: t.Optional(t.String()),
    'effective_date.gt': t.Optional(t.String()),
    'effective_date.gte': t.Optional(t.String()),
    'effective_date.lt': t.Optional(t.String()),
    'effective_date.lte': t.Optional(t.String()),
    risk_total_score: t.Optional(t.Number({ format: 'double' })),
    'risk_total_score.gt': t.Optional(t.Number({ format: 'double' })),
    'risk_total_score.gte': t.Optional(t.Number({ format: 'double' })),
    'risk_total_score.lt': t.Optional(t.Number({ format: 'double' })),
    'risk_total_score.lte': t.Optional(t.Number({ format: 'double' })),
    reward_score: t.Optional(t.Number({ format: 'double' })),
    'reward_score.gt': t.Optional(t.Number({ format: 'double' })),
    'reward_score.gte': t.Optional(t.Number({ format: 'double' })),
    'reward_score.lt': t.Optional(t.Number({ format: 'double' })),
    'reward_score.lte': t.Optional(t.Number({ format: 'double' })),
    quant_total_score: t.Optional(t.Number({ format: 'double' })),
    'quant_total_score.gt': t.Optional(t.Number({ format: 'double' })),
    'quant_total_score.gte': t.Optional(t.Number({ format: 'double' })),
    'quant_total_score.lt': t.Optional(t.Number({ format: 'double' })),
    'quant_total_score.lte': t.Optional(t.Number({ format: 'double' })),
    quant_grade: t.Optional(t.String()),
    'quant_grade.any_of': t.Optional(t.String()),
    'quant_grade.gt': t.Optional(t.String()),
    'quant_grade.gte': t.Optional(t.String()),
    'quant_grade.lt': t.Optional(t.String()),
    'quant_grade.lte': t.Optional(t.String()),
    quant_composite_technical: t.Optional(t.Number({ format: 'double' })),
    'quant_composite_technical.gt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_technical.gte': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_technical.lt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_technical.lte': t.Optional(t.Number({ format: 'double' })),
    quant_composite_sentiment: t.Optional(t.Number({ format: 'double' })),
    'quant_composite_sentiment.gt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_sentiment.gte': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_sentiment.lt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_sentiment.lte': t.Optional(t.Number({ format: 'double' })),
    quant_composite_behavioral: t.Optional(t.Number({ format: 'double' })),
    'quant_composite_behavioral.gt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_behavioral.gte': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_behavioral.lt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_behavioral.lte': t.Optional(t.Number({ format: 'double' })),
    quant_composite_fundamental: t.Optional(t.Number({ format: 'double' })),
    'quant_composite_fundamental.gt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_fundamental.gte': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_fundamental.lt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_fundamental.lte': t.Optional(t.Number({ format: 'double' })),
    quant_composite_global: t.Optional(t.Number({ format: 'double' })),
    'quant_composite_global.gt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_global.gte': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_global.lt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_global.lte': t.Optional(t.Number({ format: 'double' })),
    quant_composite_quality: t.Optional(t.Number({ format: 'double' })),
    'quant_composite_quality.gt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_quality.gte': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_quality.lt': t.Optional(t.Number({ format: 'double' })),
    'quant_composite_quality.lte': t.Optional(t.Number({ format: 'double' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'composite_ticker.asc' })),
  }),
  getEtfGlobalV1AnalyticsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        composite_ticker: t.Optional(
          t.String({
            description: 'The stock ticker symbol used to identify this ETF product on exchanges.',
          }),
        ),
        effective_date: t.Optional(
          t.Date({
            description:
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          }),
        ),
        processed_date: t.Optional(
          t.Date({
            description: 'The date showing when ETF Global received and processed the data.',
          }),
        ),
        quant_composite_behavioral: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Behavioral analysis score measuring investor psychology and market behavior patterns.',
          }),
        ),
        quant_composite_fundamental: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
          }),
        ),
        quant_composite_global: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Overall global theme score combining sector and country analysis for macro investment views.',
          }),
        ),
        quant_composite_quality: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
          }),
        ),
        quant_composite_sentiment: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
          }),
        ),
        quant_composite_technical: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
          }),
        ),
        quant_fundamental_div: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
          }),
        ),
        quant_fundamental_pb: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
          }),
        ),
        quant_fundamental_pcf: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
          }),
        ),
        quant_fundamental_pe: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
          }),
        ),
        quant_global_country: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Quantitative score analyzing global country themes and country-specific market factors.',
          }),
        ),
        quant_global_sector: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Quantitative score analyzing global sector themes and sector-specific performance factors.',
          }),
        ),
        quant_grade: t.Optional(
          t.String({
            description:
              "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
          }),
        ),
        quant_quality_diversification: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
          }),
        ),
        quant_quality_firm: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
          }),
        ),
        quant_quality_liquidity: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
          }),
        ),
        quant_sentiment_iv: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Market sentiment score derived from implied volatility levels in options markets.',
          }),
        ),
        quant_sentiment_pc: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Market sentiment score derived from put/call option ratios and options activity.',
          }),
        ),
        quant_sentiment_si: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Market sentiment score based on short interest levels and short selling activity.',
          }),
        ),
        quant_technical_it: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Intermediate-term technical analysis score evaluating medium-term price trends.',
          }),
        ),
        quant_technical_lt: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Long-term technical analysis score assessing extended price trend patterns.',
          }),
        ),
        quant_technical_st: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Short-term technical analysis score based on recent price movements and trading patterns.',
          }),
        ),
        quant_total_score: t.Optional(
          t.Number({
            format: 'double',
            description:
              "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
          }),
        ),
        reward_score: t.Optional(
          t.Number({
            format: 'double',
            description:
              "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
          }),
        ),
        risk_country: t.Optional(
          t.Number({
            format: 'double',
            description:
              "A component score assessing country-specific risks based on the ETF's geographic exposure.",
          }),
        ),
        risk_deviation: t.Optional(
          t.Number({
            format: 'double',
            description:
              'A component score measuring how much the ETF deviates from expected performance.',
          }),
        ),
        risk_efficiency: t.Optional(
          t.Number({
            format: 'double',
            description:
              'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
          }),
        ),
        risk_liquidity: t.Optional(
          t.Number({
            format: 'double',
            description:
              'A component score measuring the liquidity risk and ease of trading the ETF.',
          }),
        ),
        risk_structure: t.Optional(
          t.Number({
            format: 'double',
            description:
              "A component score evaluating risks related to the ETF's structural design and mechanics.",
          }),
        ),
        risk_total_score: t.Optional(
          t.Number({
            format: 'double',
            description:
              "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
          }),
        ),
        risk_volatility: t.Optional(
          t.Number({
            format: 'double',
            description:
              "A component score measuring the volatility risk of the ETF's price movements.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1AnalyticsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1ConstituentsQuery: t.Object({
    composite_ticker: t.Optional(t.String()),
    'composite_ticker.any_of': t.Optional(t.String()),
    'composite_ticker.gt': t.Optional(t.String()),
    'composite_ticker.gte': t.Optional(t.String()),
    'composite_ticker.lt': t.Optional(t.String()),
    'composite_ticker.lte': t.Optional(t.String()),
    constituent_ticker: t.Optional(t.String()),
    'constituent_ticker.any_of': t.Optional(t.String()),
    'constituent_ticker.gt': t.Optional(t.String()),
    'constituent_ticker.gte': t.Optional(t.String()),
    'constituent_ticker.lt': t.Optional(t.String()),
    'constituent_ticker.lte': t.Optional(t.String()),
    effective_date: t.Optional(t.String()),
    'effective_date.gt': t.Optional(t.String()),
    'effective_date.gte': t.Optional(t.String()),
    'effective_date.lt': t.Optional(t.String()),
    'effective_date.lte': t.Optional(t.String()),
    processed_date: t.Optional(t.String()),
    'processed_date.gt': t.Optional(t.String()),
    'processed_date.gte': t.Optional(t.String()),
    'processed_date.lt': t.Optional(t.String()),
    'processed_date.lte': t.Optional(t.String()),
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
    figi: t.Optional(t.String()),
    'figi.any_of': t.Optional(t.String()),
    'figi.gt': t.Optional(t.String()),
    'figi.gte': t.Optional(t.String()),
    'figi.lt': t.Optional(t.String()),
    'figi.lte': t.Optional(t.String()),
    sedol: t.Optional(t.String()),
    'sedol.any_of': t.Optional(t.String()),
    'sedol.gt': t.Optional(t.String()),
    'sedol.gte': t.Optional(t.String()),
    'sedol.lt': t.Optional(t.String()),
    'sedol.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'composite_ticker.asc' })),
  }),
  getEtfGlobalV1ConstituentsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        asset_class: t.Optional(
          t.String({
            description:
              'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
          }),
        ),
        composite_ticker: t.Optional(
          t.String({
            description:
              'The stock ticker symbol of the ETF that holds these constituent securities.',
          }),
        ),
        constituent_name: t.Optional(
          t.String({
            description: 'The full company or security name of the constituent holding.',
          }),
        ),
        constituent_rank: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
        }),
        constituent_ticker: t.Optional(
          t.String({
            description: 'The stock ticker symbol of the individual security held within the ETF.',
          }),
        ),
        country_of_exchange: t.Optional(
          t.String({
            description:
              'The country where the exchange that lists this constituent security is located.',
          }),
        ),
        currency_traded: t.Optional(
          t.String({
            description:
              'The local currency in which this constituent security is denominated and traded.',
          }),
        ),
        effective_date: t.Date({
          description:
            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
        }),
        exchange: t.Optional(
          t.String({
            description:
              'The name of the stock exchange where this constituent security is primarily traded.',
          }),
        ),
        figi: t.Optional(
          t.String({
            description:
              'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
          }),
        ),
        isin: t.Optional(
          t.String({
            description:
              'The International Securities Identification Number, a global standard for identifying securities.',
          }),
        ),
        market_value: t.Optional(
          t.Number({
            format: 'double',
            description: 'The total market value of this constituent position held by the ETF.',
          }),
        ),
        processed_date: t.Optional(
          t.Date({
            description: 'The date showing when ETF Global received and processed the data.',
          }),
        ),
        security_type: t.Optional(
          t.String({
            description:
              "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
          }),
        ),
        sedol: t.Optional(
          t.String({
            description:
              'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
          }),
        ),
        shares_held: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The number of shares of this constituent security that the ETF currently owns.',
          }),
        ),
        us_code: t.Optional(
          t.String({
            description: 'A unique identifier code for the constituent security in US markets.',
          }),
        ),
        weight: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1ConstituentsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1FundFlowsQuery: t.Object({
    processed_date: t.Optional(t.String()),
    'processed_date.gt': t.Optional(t.String()),
    'processed_date.gte': t.Optional(t.String()),
    'processed_date.lt': t.Optional(t.String()),
    'processed_date.lte': t.Optional(t.String()),
    effective_date: t.Optional(t.String()),
    'effective_date.gt': t.Optional(t.String()),
    'effective_date.gte': t.Optional(t.String()),
    'effective_date.lt': t.Optional(t.String()),
    'effective_date.lte': t.Optional(t.String()),
    composite_ticker: t.Optional(t.String()),
    'composite_ticker.any_of': t.Optional(t.String()),
    'composite_ticker.gt': t.Optional(t.String()),
    'composite_ticker.gte': t.Optional(t.String()),
    'composite_ticker.lt': t.Optional(t.String()),
    'composite_ticker.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'composite_ticker.asc' })),
  }),
  getEtfGlobalV1FundFlowsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        composite_ticker: t.Optional(
          t.String({
            description: 'The stock ticker symbol used to identify this ETF on exchanges.',
          }),
        ),
        effective_date: t.Optional(
          t.Date({
            description:
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          }),
        ),
        fund_flow: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
          }),
        ),
        nav: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
          }),
        ),
        processed_date: t.Optional(
          t.Date({
            description: 'The date showing when ETF Global received and processed the data.',
          }),
        ),
        shares_outstanding: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The total number of ETF shares currently issued and outstanding in the market.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1FundFlowsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1ProfilesQuery: t.Object({
    processed_date: t.Optional(t.String()),
    'processed_date.gt': t.Optional(t.String()),
    'processed_date.gte': t.Optional(t.String()),
    'processed_date.lt': t.Optional(t.String()),
    'processed_date.lte': t.Optional(t.String()),
    effective_date: t.Optional(t.String()),
    'effective_date.gt': t.Optional(t.String()),
    'effective_date.gte': t.Optional(t.String()),
    'effective_date.lt': t.Optional(t.String()),
    'effective_date.lte': t.Optional(t.String()),
    composite_ticker: t.Optional(t.String()),
    'composite_ticker.any_of': t.Optional(t.String()),
    'composite_ticker.gt': t.Optional(t.String()),
    'composite_ticker.gte': t.Optional(t.String()),
    'composite_ticker.lt': t.Optional(t.String()),
    'composite_ticker.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'composite_ticker.asc' })),
  }),
  getEtfGlobalV1ProfilesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        administrator: t.Optional(t.String({ description: 'The administrator of the ETF.' })),
        advisor: t.Optional(t.String({ description: 'The investment advisor of the ETF.' })),
        asset_class: t.Optional(
          t.String({
            description:
              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
          }),
        ),
        aum: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The total assets under management, representing the current market value of all assets held by the ETF.',
          }),
        ),
        avg_daily_trading_volume: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
          }),
        ),
        bid_ask_spread: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
          }),
        ),
        call_volume: t.Optional(
          t.Number({ format: 'double', description: 'Call options volume.' }),
        ),
        category: t.Optional(
          t.String({
            description:
              "The broad investment category that describes the ETF's investment focus and strategy.",
          }),
        ),
        composite_ticker: t.Optional(
          t.String({
            description: 'The stock ticker symbol used to identify this ETF product on exchanges.',
          }),
        ),
        coupon_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Coupon exposure breakdown for fixed income ETFs.',
          }),
        ),
        creation_fee: t.Optional(
          t.Number({
            format: 'double',
            description: 'The fee for creating new shares of the ETF.',
          }),
        ),
        creation_unit_size: t.Optional(
          t.Number({ format: 'double', description: 'The size of creation units for the ETF.' }),
        ),
        currency_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Currency exposure breakdown of the ETF.',
          }),
        ),
        custodian: t.Optional(t.String({ description: 'The custodian of the ETF assets.' })),
        description: t.Optional(
          t.String({ description: 'The official name and description of the ETF product.' }),
        ),
        development_class: t.Optional(
          t.String({
            description:
              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
          }),
        ),
        discount_premium: t.Optional(
          t.Number({ format: 'double', description: 'Discount or premium to net asset value.' }),
        ),
        distribution_frequency: t.Optional(
          t.String({ description: 'How frequently the ETF makes distributions.' }),
        ),
        distributor: t.Optional(t.String({ description: 'The distributor of the ETF.' })),
        effective_date: t.Optional(
          t.Date({
            description:
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          }),
        ),
        fee_waivers: t.Optional(
          t.Number({ format: 'double', description: 'Any fee waivers applied to the ETF.' }),
        ),
        fiscal_year_end: t.Optional(
          t.String({ description: 'The fiscal year end date for the ETF.' }),
        ),
        focus: t.Optional(
          t.String({
            description:
              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
          }),
        ),
        futures_commission_merchant: t.Optional(
          t.String({ description: 'The futures commission merchant, if applicable.' }),
        ),
        geographic_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Geographic exposure breakdown of the ETF.',
          }),
        ),
        inception_date: t.Optional(
          t.Date({
            description:
              'The date when this ETF was first launched and became available for trading.',
          }),
        ),
        industry_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Industry exposure breakdown of the ETF.',
          }),
        ),
        industry_group_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Industry group exposure breakdown of the ETF.',
          }),
        ),
        issuer: t.Optional(
          t.String({
            description:
              'The financial institution or fund company that created and sponsors this ETF.',
          }),
        ),
        lead_market_maker: t.Optional(
          t.String({ description: 'The lead market maker for the ETF.' }),
        ),
        leverage_style: t.String({
          description:
            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
        }),
        levered_amount: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
          }),
        ),
        listing_exchange: t.Optional(
          t.String({ description: 'The primary exchange where the ETF is listed.' }),
        ),
        management_classification: t.String({
          description:
            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
        }),
        management_fee: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
          }),
        ),
        maturity_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Maturity exposure breakdown for fixed income ETFs.',
          }),
        ),
        net_expenses: t.Optional(
          t.Number({ format: 'double', description: 'Net expenses after waivers.' }),
        ),
        num_holdings: t.Optional(
          t.Number({ format: 'double', description: 'Number of holdings in the ETF.' }),
        ),
        options_available: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Availability of options on the ETF.',
          }),
        ),
        options_volume: t.Optional(
          t.Number({ format: 'double', description: 'Options trading volume for the ETF.' }),
        ),
        other_expenses: t.Optional(
          t.Number({ format: 'double', description: 'Other expenses charged by the ETF.' }),
        ),
        portfolio_manager: t.Optional(
          t.String({ description: 'The portfolio manager of the ETF.' }),
        ),
        primary_benchmark: t.Optional(
          t.String({
            description:
              'The main index or benchmark that this ETF is designed to track or replicate.',
          }),
        ),
        processed_date: t.Optional(
          t.Date({
            description: 'The date showing when ETF Global received and processed the data.',
          }),
        ),
        product_type: t.String({
          description:
            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
        }),
        put_call_ratio: t.Optional(
          t.Number({ format: 'double', description: 'Put/call ratio for options on the ETF.' }),
        ),
        put_volume: t.Optional(t.Number({ format: 'double', description: 'Put options volume.' })),
        region: t.Optional(
          t.String({
            description:
              'The geographic region or area of the world where the ETF concentrates its investments.',
          }),
        ),
        sector_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Sector exposure breakdown of the ETF.',
          }),
        ),
        short_interest: t.Optional(
          t.Number({ format: 'double', description: 'Short interest in the ETF.' }),
        ),
        subadvisor: t.Optional(
          t.String({ description: 'The subadvisor of the ETF, if applicable.' }),
        ),
        subindustry_exposure: t.Optional(
          t.Array(t.Object({ key: t.String(), value: t.Number({ format: 'double' }) }), {
            description: 'Sub-industry exposure breakdown of the ETF.',
          }),
        ),
        tax_classification: t.Optional(
          t.String({
            description:
              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
          }),
        ),
        total_expenses: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
          }),
        ),
        transfer_agent: t.Optional(t.String({ description: 'The transfer agent for the ETF.' })),
        trustee: t.Optional(t.String({ description: 'The trustee of the ETF.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1ProfilesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1TaxonomiesQuery: t.Object({
    processed_date: t.Optional(t.String()),
    'processed_date.gt': t.Optional(t.String()),
    'processed_date.gte': t.Optional(t.String()),
    'processed_date.lt': t.Optional(t.String()),
    'processed_date.lte': t.Optional(t.String()),
    effective_date: t.Optional(t.String()),
    'effective_date.gt': t.Optional(t.String()),
    'effective_date.gte': t.Optional(t.String()),
    'effective_date.lt': t.Optional(t.String()),
    'effective_date.lte': t.Optional(t.String()),
    composite_ticker: t.Optional(t.String()),
    'composite_ticker.any_of': t.Optional(t.String()),
    'composite_ticker.gt': t.Optional(t.String()),
    'composite_ticker.gte': t.Optional(t.String()),
    'composite_ticker.lt': t.Optional(t.String()),
    'composite_ticker.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'composite_ticker.asc' })),
  }),
  getEtfGlobalV1TaxonomiesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        asset_class: t.Optional(
          t.String({
            description:
              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
          }),
        ),
        category: t.Optional(
          t.String({
            description:
              "The broad investment category that describes the ETF's investment focus and strategy.",
          }),
        ),
        composite_ticker: t.Optional(
          t.String({
            description: 'The stock ticker symbol used to identify this ETF product on exchanges.',
          }),
        ),
        country: t.Optional(
          t.String({ description: 'The specific country focus of the ETF, if applicable.' }),
        ),
        credit_quality_rating: t.Optional(
          t.String({ description: 'Credit quality rating for fixed income ETFs.' }),
        ),
        description: t.Optional(
          t.String({ description: 'The official name and description of the ETF product.' }),
        ),
        development_class: t.Optional(
          t.String({
            description:
              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
          }),
        ),
        duration: t.Optional(
          t.String({ description: 'The duration characteristics for fixed income ETFs.' }),
        ),
        effective_date: t.Optional(
          t.Date({
            description:
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
          }),
        ),
        esg: t.Optional(
          t.String({ description: 'Environmental, Social, and Governance characteristics.' }),
        ),
        exposure_mechanism: t.Optional(
          t.String({ description: 'The mechanism used to achieve exposure.' }),
        ),
        factor: t.Optional(
          t.String({ description: 'Factor exposure characteristics of the ETF.' }),
        ),
        focus: t.Optional(
          t.String({
            description:
              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
          }),
        ),
        hedge_reset: t.Optional(
          t.String({ description: 'The frequency of hedge reset, if applicable.' }),
        ),
        holdings_disclosure_frequency: t.Optional(
          t.String({ description: 'How frequently holdings are disclosed.' }),
        ),
        inception_date: t.Optional(
          t.Date({
            description:
              'The date when this ETF was first launched and became available for trading.',
          }),
        ),
        isin: t.Optional(
          t.String({
            description:
              'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
          }),
        ),
        issuer: t.Optional(
          t.String({
            description:
              'The financial institution or fund company that created and sponsors this ETF.',
          }),
        ),
        leverage_reset: t.Optional(
          t.String({ description: 'The frequency of leverage reset, if applicable.' }),
        ),
        leverage_style: t.String({
          description:
            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
        }),
        levered_amount: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
          }),
        ),
        management_classification: t.String({
          description:
            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
        }),
        management_style: t.Optional(
          t.String({
            description:
              'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
          }),
        ),
        maturity: t.Optional(
          t.String({ description: 'The maturity profile for fixed income ETFs.' }),
        ),
        objective: t.Optional(
          t.String({ description: 'The primary investment objective of the ETF.' }),
        ),
        primary_benchmark: t.Optional(
          t.String({
            description:
              'The main index or benchmark that this ETF is designed to track or replicate.',
          }),
        ),
        processed_date: t.Optional(
          t.Date({
            description: 'The date showing when ETF Global received and processed the data.',
          }),
        ),
        product_type: t.String({
          description:
            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
        }),
        rebalance_frequency: t.Optional(
          t.String({ description: 'How frequently the ETF rebalances its holdings.' }),
        ),
        reconstitution_frequency: t.Optional(
          t.String({ description: 'How frequently the index is reconstituted.' }),
        ),
        region: t.Optional(
          t.String({
            description:
              'The geographic region or area of the world where the ETF concentrates its investments.',
          }),
        ),
        secondary_objective: t.Optional(
          t.String({ description: 'The secondary investment objective, if applicable.' }),
        ),
        selection_methodology: t.Optional(
          t.String({ description: 'The methodology used to select securities.' }),
        ),
        selection_universe: t.Optional(
          t.String({ description: 'The universe from which securities are selected.' }),
        ),
        strategic_focus: t.Optional(
          t.String({ description: 'The strategic investment focus of the ETF.' }),
        ),
        targeted_focus: t.Optional(
          t.String({ description: 'The targeted investment focus of the ETF.' }),
        ),
        tax_classification: t.Optional(
          t.String({
            description:
              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
          }),
        ),
        us_code: t.Optional(
          t.String({
            description: 'A unique identifier code that identifies this ETF in US markets.',
          }),
        ),
        weighting_methodology: t.Optional(
          t.String({ description: 'The methodology used to weight holdings.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getEtfGlobalV1TaxonomiesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type EtfGlobalModel = {
  [k in keyof typeof EtfGlobalModel]: UnwrapSchema<(typeof EtfGlobalModel)[k]>
}
