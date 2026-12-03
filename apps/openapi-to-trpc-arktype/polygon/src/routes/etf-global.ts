import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const etfGlobalRouter = t.router({
  getEtfGlobalV1Analytics: t.procedure
    .input(
      type({
        'composite_ticker?': 'string',
        'composite_ticker.any_of?': 'string',
        'composite_ticker.gt?': 'string',
        'composite_ticker.gte?': 'string',
        'composite_ticker.lt?': 'string',
        'composite_ticker.lte?': 'string',
        'processed_date?': 'string',
        'processed_date.gt?': 'string',
        'processed_date.gte?': 'string',
        'processed_date.lt?': 'string',
        'processed_date.lte?': 'string',
        'effective_date?': 'string',
        'effective_date.gt?': 'string',
        'effective_date.gte?': 'string',
        'effective_date.lt?': 'string',
        'effective_date.lte?': 'string',
        'risk_total_score?': 'number',
        'risk_total_score.gt?': 'number',
        'risk_total_score.gte?': 'number',
        'risk_total_score.lt?': 'number',
        'risk_total_score.lte?': 'number',
        'reward_score?': 'number',
        'reward_score.gt?': 'number',
        'reward_score.gte?': 'number',
        'reward_score.lt?': 'number',
        'reward_score.lte?': 'number',
        'quant_total_score?': 'number',
        'quant_total_score.gt?': 'number',
        'quant_total_score.gte?': 'number',
        'quant_total_score.lt?': 'number',
        'quant_total_score.lte?': 'number',
        'quant_grade?': 'string',
        'quant_grade.any_of?': 'string',
        'quant_grade.gt?': 'string',
        'quant_grade.gte?': 'string',
        'quant_grade.lt?': 'string',
        'quant_grade.lte?': 'string',
        'quant_composite_technical?': 'number',
        'quant_composite_technical.gt?': 'number',
        'quant_composite_technical.gte?': 'number',
        'quant_composite_technical.lt?': 'number',
        'quant_composite_technical.lte?': 'number',
        'quant_composite_sentiment?': 'number',
        'quant_composite_sentiment.gt?': 'number',
        'quant_composite_sentiment.gte?': 'number',
        'quant_composite_sentiment.lt?': 'number',
        'quant_composite_sentiment.lte?': 'number',
        'quant_composite_behavioral?': 'number',
        'quant_composite_behavioral.gt?': 'number',
        'quant_composite_behavioral.gte?': 'number',
        'quant_composite_behavioral.lt?': 'number',
        'quant_composite_behavioral.lte?': 'number',
        'quant_composite_fundamental?': 'number',
        'quant_composite_fundamental.gt?': 'number',
        'quant_composite_fundamental.gte?': 'number',
        'quant_composite_fundamental.lt?': 'number',
        'quant_composite_fundamental.lte?': 'number',
        'quant_composite_global?': 'number',
        'quant_composite_global.gt?': 'number',
        'quant_composite_global.gte?': 'number',
        'quant_composite_global.lt?': 'number',
        'quant_composite_global.lte?': 'number',
        'quant_composite_quality?': 'number',
        'quant_composite_quality.gt?': 'number',
        'quant_composite_quality.gte?': 'number',
        'quant_composite_quality.lt?': 'number',
        'quant_composite_quality.lte?': 'number',
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            'composite_ticker?': type('string').describe(
              'The stock ticker symbol used to identify this ETF product on exchanges.',
            ),
            'effective_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            ),
            'processed_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date showing when ETF Global received and processed the data.'),
            'quant_composite_behavioral?': type('number').describe(
              'Behavioral analysis score measuring investor psychology and market behavior patterns.',
            ),
            'quant_composite_fundamental?': type('number').describe(
              'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
            ),
            'quant_composite_global?': type('number').describe(
              'Overall global theme score combining sector and country analysis for macro investment views.',
            ),
            'quant_composite_quality?': type('number').describe(
              'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
            ),
            'quant_composite_sentiment?': type('number').describe(
              'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
            ),
            'quant_composite_technical?': type('number').describe(
              'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
            ),
            'quant_fundamental_div?': type('number').describe(
              "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
            ),
            'quant_fundamental_pb?': type('number').describe(
              "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
            ),
            'quant_fundamental_pcf?': type('number').describe(
              "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
            ),
            'quant_fundamental_pe?': type('number').describe(
              "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
            ),
            'quant_global_country?': type('number').describe(
              'Quantitative score analyzing global country themes and country-specific market factors.',
            ),
            'quant_global_sector?': type('number').describe(
              'Quantitative score analyzing global sector themes and sector-specific performance factors.',
            ),
            'quant_grade?': type('string').describe(
              "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
            ),
            'quant_quality_diversification?': type('number').describe(
              'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
            ),
            'quant_quality_firm?': type('number').describe(
              "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
            ),
            'quant_quality_liquidity?': type('number').describe(
              'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
            ),
            'quant_sentiment_iv?': type('number').describe(
              'Market sentiment score derived from implied volatility levels in options markets.',
            ),
            'quant_sentiment_pc?': type('number').describe(
              'Market sentiment score derived from put/call option ratios and options activity.',
            ),
            'quant_sentiment_si?': type('number').describe(
              'Market sentiment score based on short interest levels and short selling activity.',
            ),
            'quant_technical_it?': type('number').describe(
              'Intermediate-term technical analysis score evaluating medium-term price trends.',
            ),
            'quant_technical_lt?': type('number').describe(
              'Long-term technical analysis score assessing extended price trend patterns.',
            ),
            'quant_technical_st?': type('number').describe(
              'Short-term technical analysis score based on recent price movements and trading patterns.',
            ),
            'quant_total_score?': type('number').describe(
              "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
            ),
            'reward_score?': type('number').describe(
              "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
            ),
            'risk_country?': type('number').describe(
              "A component score assessing country-specific risks based on the ETF's geographic exposure.",
            ),
            'risk_deviation?': type('number').describe(
              'A component score measuring how much the ETF deviates from expected performance.',
            ),
            'risk_efficiency?': type('number').describe(
              'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
            ),
            'risk_liquidity?': type('number').describe(
              'A component score measuring the liquidity risk and ease of trading the ETF.',
            ),
            'risk_structure?': type('number').describe(
              "A component score evaluating risks related to the ETF's structural design and mechanics.",
            ),
            'risk_total_score?': type('number').describe(
              "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
            ),
            'risk_volatility?': type('number').describe(
              "A component score measuring the volatility risk of the ETF's price movements.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1Constituents: t.procedure
    .input(
      type({
        'composite_ticker?': 'string',
        'composite_ticker.any_of?': 'string',
        'composite_ticker.gt?': 'string',
        'composite_ticker.gte?': 'string',
        'composite_ticker.lt?': 'string',
        'composite_ticker.lte?': 'string',
        'constituent_ticker?': 'string',
        'constituent_ticker.any_of?': 'string',
        'constituent_ticker.gt?': 'string',
        'constituent_ticker.gte?': 'string',
        'constituent_ticker.lt?': 'string',
        'constituent_ticker.lte?': 'string',
        'effective_date?': 'string',
        'effective_date.gt?': 'string',
        'effective_date.gte?': 'string',
        'effective_date.lt?': 'string',
        'effective_date.lte?': 'string',
        'processed_date?': 'string',
        'processed_date.gt?': 'string',
        'processed_date.gte?': 'string',
        'processed_date.lt?': 'string',
        'processed_date.lte?': 'string',
        'us_code?': 'string',
        'us_code.any_of?': 'string',
        'us_code.gt?': 'string',
        'us_code.gte?': 'string',
        'us_code.lt?': 'string',
        'us_code.lte?': 'string',
        'isin?': 'string',
        'isin.any_of?': 'string',
        'isin.gt?': 'string',
        'isin.gte?': 'string',
        'isin.lt?': 'string',
        'isin.lte?': 'string',
        'figi?': 'string',
        'figi.any_of?': 'string',
        'figi.gt?': 'string',
        'figi.gte?': 'string',
        'figi.lt?': 'string',
        'figi.lte?': 'string',
        'sedol?': 'string',
        'sedol.any_of?': 'string',
        'sedol.gt?': 'string',
        'sedol.gte?': 'string',
        'sedol.lt?': 'string',
        'sedol.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            'asset_class?': type('string').describe(
              'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
            ),
            'composite_ticker?': type('string').describe(
              'The stock ticker symbol of the ETF that holds these constituent securities.',
            ),
            'constituent_name?': type('string').describe(
              'The full company or security name of the constituent holding.',
            ),
            constituent_rank: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
              ),
            'constituent_ticker?': type('string').describe(
              'The stock ticker symbol of the individual security held within the ETF.',
            ),
            'country_of_exchange?': type('string').describe(
              'The country where the exchange that lists this constituent security is located.',
            ),
            'currency_traded?': type('string').describe(
              'The local currency in which this constituent security is denominated and traded.',
            ),
            effective_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            ),
            'exchange?': type('string').describe(
              'The name of the stock exchange where this constituent security is primarily traded.',
            ),
            'figi?': type('string').describe(
              'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
            ),
            'isin?': type('string').describe(
              'The International Securities Identification Number, a global standard for identifying securities.',
            ),
            'market_value?': type('number').describe(
              'The total market value of this constituent position held by the ETF.',
            ),
            'processed_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date showing when ETF Global received and processed the data.'),
            'security_type?': type('string').describe(
              "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
            ),
            'sedol?': type('string').describe(
              'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
            ),
            'shares_held?': type('number').describe(
              'The number of shares of this constituent security that the ETF currently owns.',
            ),
            'us_code?': type('string').describe(
              'A unique identifier code for the constituent security in US markets.',
            ),
            'weight?': type('number').describe(
              "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1FundFlows: t.procedure
    .input(
      type({
        'processed_date?': 'string',
        'processed_date.gt?': 'string',
        'processed_date.gte?': 'string',
        'processed_date.lt?': 'string',
        'processed_date.lte?': 'string',
        'effective_date?': 'string',
        'effective_date.gt?': 'string',
        'effective_date.gte?': 'string',
        'effective_date.lt?': 'string',
        'effective_date.lte?': 'string',
        'composite_ticker?': 'string',
        'composite_ticker.any_of?': 'string',
        'composite_ticker.gt?': 'string',
        'composite_ticker.gte?': 'string',
        'composite_ticker.lt?': 'string',
        'composite_ticker.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            'composite_ticker?': type('string').describe(
              'The stock ticker symbol used to identify this ETF on exchanges.',
            ),
            'effective_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            ),
            'fund_flow?': type('number').describe(
              'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
            ),
            'nav?': type('number').describe(
              "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
            ),
            'processed_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date showing when ETF Global received and processed the data.'),
            'shares_outstanding?': type('number').describe(
              'The total number of ETF shares currently issued and outstanding in the market.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1Profiles: t.procedure
    .input(
      type({
        'processed_date?': 'string',
        'processed_date.gt?': 'string',
        'processed_date.gte?': 'string',
        'processed_date.lt?': 'string',
        'processed_date.lte?': 'string',
        'effective_date?': 'string',
        'effective_date.gt?': 'string',
        'effective_date.gte?': 'string',
        'effective_date.lt?': 'string',
        'effective_date.lte?': 'string',
        'composite_ticker?': 'string',
        'composite_ticker.any_of?': 'string',
        'composite_ticker.gt?': 'string',
        'composite_ticker.gte?': 'string',
        'composite_ticker.lt?': 'string',
        'composite_ticker.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            'administrator?': type('string').describe('The administrator of the ETF.'),
            'advisor?': type('string').describe('The investment advisor of the ETF.'),
            'asset_class?': type('string').describe(
              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
            ),
            'aum?': type('number').describe(
              'The total assets under management, representing the current market value of all assets held by the ETF.',
            ),
            'avg_daily_trading_volume?': type('number').describe(
              'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
            ),
            'bid_ask_spread?': type('number').describe(
              'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
            ),
            'call_volume?': type('number').describe('Call options volume.'),
            'category?': type('string').describe(
              "The broad investment category that describes the ETF's investment focus and strategy.",
            ),
            'composite_ticker?': type('string').describe(
              'The stock ticker symbol used to identify this ETF product on exchanges.',
            ),
            'coupon_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Coupon exposure breakdown for fixed income ETFs.'),
            'creation_fee?': type('number').describe('The fee for creating new shares of the ETF.'),
            'creation_unit_size?': type('number').describe(
              'The size of creation units for the ETF.',
            ),
            'currency_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Currency exposure breakdown of the ETF.'),
            'custodian?': type('string').describe('The custodian of the ETF assets.'),
            'description?': type('string').describe(
              'The official name and description of the ETF product.',
            ),
            'development_class?': type('string').describe(
              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
            ),
            'discount_premium?': type('number').describe('Discount or premium to net asset value.'),
            'distribution_frequency?': type('string').describe(
              'How frequently the ETF makes distributions.',
            ),
            'distributor?': type('string').describe('The distributor of the ETF.'),
            'effective_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            ),
            'fee_waivers?': type('number').describe('Any fee waivers applied to the ETF.'),
            'fiscal_year_end?': type('string').describe('The fiscal year end date for the ETF.'),
            'focus?': type('string').describe(
              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
            ),
            'futures_commission_merchant?': type('string').describe(
              'The futures commission merchant, if applicable.',
            ),
            'geographic_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Geographic exposure breakdown of the ETF.'),
            'inception_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date when this ETF was first launched and became available for trading.',
            ),
            'industry_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Industry exposure breakdown of the ETF.'),
            'industry_group_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Industry group exposure breakdown of the ETF.'),
            'issuer?': type('string').describe(
              'The financial institution or fund company that created and sponsors this ETF.',
            ),
            'lead_market_maker?': type('string').describe('The lead market maker for the ETF.'),
            leverage_style: type('string').describe(
              "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
            ),
            'levered_amount?': type('number').describe(
              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
            ),
            'listing_exchange?': type('string').describe(
              'The primary exchange where the ETF is listed.',
            ),
            management_classification: type('string').describe(
              'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
            ),
            'management_fee?': type('number').describe(
              "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
            ),
            'maturity_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Maturity exposure breakdown for fixed income ETFs.'),
            'net_expenses?': type('number').describe('Net expenses after waivers.'),
            'num_holdings?': type('number').describe('Number of holdings in the ETF.'),
            'options_available?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Availability of options on the ETF.'),
            'options_volume?': type('number').describe('Options trading volume for the ETF.'),
            'other_expenses?': type('number').describe('Other expenses charged by the ETF.'),
            'portfolio_manager?': type('string').describe('The portfolio manager of the ETF.'),
            'primary_benchmark?': type('string').describe(
              'The main index or benchmark that this ETF is designed to track or replicate.',
            ),
            'processed_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date showing when ETF Global received and processed the data.'),
            product_type: type('string').describe(
              "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
            ),
            'put_call_ratio?': type('number').describe('Put/call ratio for options on the ETF.'),
            'put_volume?': type('number').describe('Put options volume.'),
            'region?': type('string').describe(
              'The geographic region or area of the world where the ETF concentrates its investments.',
            ),
            'sector_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Sector exposure breakdown of the ETF.'),
            'short_interest?': type('number').describe('Short interest in the ETF.'),
            'subadvisor?': type('string').describe('The subadvisor of the ETF, if applicable.'),
            'subindustry_exposure?': type(type({ key: 'string', value: 'number' }))
              .array()
              .describe('Sub-industry exposure breakdown of the ETF.'),
            'tax_classification?': type('string').describe(
              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
            ),
            'total_expenses?': type('number').describe(
              'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
            ),
            'transfer_agent?': type('string').describe('The transfer agent for the ETF.'),
            'trustee?': type('string').describe('The trustee of the ETF.'),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtfGlobalV1Taxonomies: t.procedure
    .input(
      type({
        'processed_date?': 'string',
        'processed_date.gt?': 'string',
        'processed_date.gte?': 'string',
        'processed_date.lt?': 'string',
        'processed_date.lte?': 'string',
        'effective_date?': 'string',
        'effective_date.gt?': 'string',
        'effective_date.gte?': 'string',
        'effective_date.lt?': 'string',
        'effective_date.lte?': 'string',
        'composite_ticker?': 'string',
        'composite_ticker.any_of?': 'string',
        'composite_ticker.gt?': 'string',
        'composite_ticker.gte?': 'string',
        'composite_ticker.lt?': 'string',
        'composite_ticker.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            'asset_class?': type('string').describe(
              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
            ),
            'category?': type('string').describe(
              "The broad investment category that describes the ETF's investment focus and strategy.",
            ),
            'composite_ticker?': type('string').describe(
              'The stock ticker symbol used to identify this ETF product on exchanges.',
            ),
            'country?': type('string').describe(
              'The specific country focus of the ETF, if applicable.',
            ),
            'credit_quality_rating?': type('string').describe(
              'Credit quality rating for fixed income ETFs.',
            ),
            'description?': type('string').describe(
              'The official name and description of the ETF product.',
            ),
            'development_class?': type('string').describe(
              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
            ),
            'duration?': type('string').describe(
              'The duration characteristics for fixed income ETFs.',
            ),
            'effective_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
            ),
            'esg?': type('string').describe(
              'Environmental, Social, and Governance characteristics.',
            ),
            'exposure_mechanism?': type('string').describe(
              'The mechanism used to achieve exposure.',
            ),
            'factor?': type('string').describe('Factor exposure characteristics of the ETF.'),
            'focus?': type('string').describe(
              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
            ),
            'hedge_reset?': type('string').describe('The frequency of hedge reset, if applicable.'),
            'holdings_disclosure_frequency?': type('string').describe(
              'How frequently holdings are disclosed.',
            ),
            'inception_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The date when this ETF was first launched and became available for trading.',
            ),
            'isin?': type('string').describe(
              'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
            ),
            'issuer?': type('string').describe(
              'The financial institution or fund company that created and sponsors this ETF.',
            ),
            'leverage_reset?': type('string').describe(
              'The frequency of leverage reset, if applicable.',
            ),
            leverage_style: type('string').describe(
              "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
            ),
            'levered_amount?': type('number').describe(
              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
            ),
            management_classification: type('string').describe(
              'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
            ),
            'management_style?': type('string').describe(
              'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
            ),
            'maturity?': type('string').describe('The maturity profile for fixed income ETFs.'),
            'objective?': type('string').describe('The primary investment objective of the ETF.'),
            'primary_benchmark?': type('string').describe(
              'The main index or benchmark that this ETF is designed to track or replicate.',
            ),
            'processed_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The date showing when ETF Global received and processed the data.'),
            product_type: type('string').describe(
              "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
            ),
            'rebalance_frequency?': type('string').describe(
              'How frequently the ETF rebalances its holdings.',
            ),
            'reconstitution_frequency?': type('string').describe(
              'How frequently the index is reconstituted.',
            ),
            'region?': type('string').describe(
              'The geographic region or area of the world where the ETF concentrates its investments.',
            ),
            'secondary_objective?': type('string').describe(
              'The secondary investment objective, if applicable.',
            ),
            'selection_methodology?': type('string').describe(
              'The methodology used to select securities.',
            ),
            'selection_universe?': type('string').describe(
              'The universe from which securities are selected.',
            ),
            'strategic_focus?': type('string').describe(
              'The strategic investment focus of the ETF.',
            ),
            'targeted_focus?': type('string').describe('The targeted investment focus of the ETF.'),
            'tax_classification?': type('string').describe(
              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
            ),
            'us_code?': type('string').describe(
              'A unique identifier code that identifies this ETF in US markets.',
            ),
            'weighting_methodology?': type('string').describe(
              'The methodology used to weight holdings.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
