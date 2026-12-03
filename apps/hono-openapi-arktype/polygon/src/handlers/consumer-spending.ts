import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const consumerSpendingHandler = new Hono()
  .get(
    '/consumer-spending/eu/v1/merchant-aggregates',
    describeRoute({
      description:
        'Aggregated consumer transactions from European credit card panels, structured for flexible analysis and faster access to insights. Each row represents daily credit card, debit card, or open banking transactions (7-day lag from transaction date) at a tagged merchant or payment processor, split across Currency, Country, Online/Offline, and Credit/Debit dimensions. Includes ticker (Bloomberg standard) and industry mapping for ~250 US public companies across 6 European countries (UK, DE, FR, IT, ES, AT). Open banking data achieves >85% fill rate at 7 days. User counts provided across 8 and 28-day windows enable custom normalization. NOTE: Individual accounts have a 30-day minimum lag from transaction_date for licensing compliance. Data returned reflects the latest available values, including any corrections from the data provider.',
      operationId: 'get_consumer-spending_eu_v1_merchant-aggregates',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'c38af84c88ba484cb8430ba1511b1f24',
                results: [
                  {
                    channel: 'offline',
                    consumer_type: 'open_banking',
                    eight_day_rolling_category_accounts: 40346,
                    eight_day_rolling_total_accounts: 463648,
                    mcc_group: 'memberships & organizations',
                    merchant_industry: 'Leisure Clubs & Facilities',
                    merchant_ticker: '0206472D US',
                    name: 'zumba fitness',
                    parent_name: 'Zumba Fitness Llc',
                    published_date: '2026-01-25',
                    spend_in_distinct_account_key_count: 0,
                    spend_in_spend: 0,
                    spend_in_transaction_count: 0,
                    spend_out_distinct_account_key_count: 1,
                    spend_out_spend: -3,
                    spend_out_transaction_count: 1,
                    total_accounts: 1,
                    total_spend: -3,
                    total_transactions: 1,
                    transaction_currency: 'GBP',
                    transaction_date: '2026-01-18',
                    twenty_eight_day_rolling_category_accounts: 91642,
                    twenty_eight_day_rolling_total_accounts: 524917,
                    type: 'merchant',
                    user_country: 'UK',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                type({
                  'next_url?': type('string').describe(
                    'If present, this value can be used to fetch the next page.',
                  ),
                  request_id: type('string').describe('A request id assigned by the server.'),
                  results: type(
                    type({
                      'channel?': type('string').describe(
                        'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
                      ),
                      'consumer_type?': type('string').describe(
                        'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
                      ),
                      'eight_day_rolling_category_accounts?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
                        ),
                      'eight_day_rolling_total_accounts?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
                        ),
                      'mcc_group?': type('string').describe(
                        'Merchant category code group associated with the merchant or payment processor.',
                      ),
                      'merchant_industry?': type('string').describe(
                        'Industry name based on GICS/BICS/ICB data classification for the merchant.',
                      ),
                      'merchant_ticker?': type('string').describe(
                        'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
                      ),
                      'name?': type('string').describe(
                        "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
                      ),
                      'parent_name?': type('string').describe(
                        "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
                      ),
                      'published_date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe(
                        'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
                      ),
                      'spend_in_distinct_account_key_count?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
                        ),
                      'spend_in_spend?': type('number').describe(
                        'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
                      ),
                      'spend_in_transaction_count?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The count of inbound transactions (refunds, returns).'),
                      'spend_out_distinct_account_key_count?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
                        ),
                      'spend_out_spend?': type('number').describe(
                        'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
                      ),
                      'spend_out_transaction_count?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The count of outbound transactions (purchases, payments).'),
                      'total_accounts?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
                        ),
                      'total_spend?': type('number').describe(
                        'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
                      ),
                      'total_transactions?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The total count of all transactions (outbound + inbound).'),
                      'transaction_currency?': type('string').describe(
                        'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
                      ),
                      'transaction_date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The calendar date when the consumer transactions occurred.'),
                      'twenty_eight_day_rolling_category_accounts?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
                        ),
                      'twenty_eight_day_rolling_total_accounts?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
                        ),
                      'type?': type('string').describe(
                        "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
                      ),
                      user_country: type('string').describe(
                        "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
                      ),
                    }),
                  )
                    .array()
                    .describe('The results for this request.'),
                  status: type("'OK'").describe("The status of this request's response."),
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
                type({
                  error: type('string').describe('A message describing the source of the error.'),
                  request_id: type('string').describe('A request id assigned by the server.'),
                  status: type("'ERROR'").describe("The status of this request's response."),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['fable'],
    }),
    validator(
      'query',
      type({
        'transaction_date?': 'string',
        'transaction_date.gt?': 'string',
        'transaction_date.gte?': 'string',
        'transaction_date.lt?': 'string',
        'transaction_date.lte?': 'string',
        'name?': 'string',
        'name.any_of?': 'string',
        'name.gt?': 'string',
        'name.gte?': 'string',
        'name.lt?': 'string',
        'name.lte?': 'string',
        'user_country?': "'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'",
        'user_country.any_of?': "'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'",
        'channel?': "'online' | 'offline' | 'bnpl'",
        'channel.any_of?': "'online' | 'offline' | 'bnpl'",
        'consumer_type?': "'consumer_credit' | 'consumer_debit' | 'open_banking'",
        'consumer_type.any_of?': "'consumer_credit' | 'consumer_debit' | 'open_banking'",
        'parent_name?': 'string',
        'parent_name.any_of?': 'string',
        'parent_name.gt?': 'string',
        'parent_name.gte?': 'string',
        'parent_name.lt?': 'string',
        'parent_name.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer-spending/eu/v1/merchant-hierarchy',
    describeRoute({
      description:
        "Reference data mapping merchants to parent companies, tickers, sectors, and industries across Fable's European consumer transaction panel. Each row represents a single merchant with its corporate hierarchy and classification metadata. Weekly snapshots contain ~3,500 merchants covering ~250 US public companies. Use lookup_name to join with the name field from the merchant-aggregates endpoint, filtering by active_from and active_to to match a specific transaction_date (e.g., active_from.lte=2025-06-15&active_to.gte=2025-06-15).",
      operationId: 'get_consumer-spending_eu_v1_merchant-hierarchy',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 'a1b2c3d4e5f6',
                results: [
                  {
                    active_from: '0001-01-01',
                    active_to: '9999-12-31',
                    category: 'General Merchandise',
                    grandparent_name: 'Amazon Inc',
                    grandparent_ticker: 'AMZN US',
                    great_grandparent_name: 'Amazon Inc',
                    great_grandparent_ticker: 'AMZN US',
                    industry: 'E-Commerce Discretionary',
                    industry_group: 'Retail - Discretionary',
                    listing_status: 'public',
                    lookup_name: 'amazon',
                    normalized_name: 'Amazon Inc',
                    parent_name: 'Amazon Inc',
                    parent_ticker: 'AMZN US',
                    sector: 'Consumer Discretionary',
                    sub_industry: 'E-Commerce Discretionary',
                    ticker: 'AMZN US',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                type({
                  'next_url?': type('string').describe(
                    'If present, this value can be used to fetch the next page.',
                  ),
                  request_id: type('string').describe('A request id assigned by the server.'),
                  results: type(
                    type({
                      'active_from?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe(
                        'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
                      ),
                      'active_to?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe(
                        'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
                      ),
                      'category?': type('string').describe(
                        "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
                      ),
                      'grandparent_name?': type('string').describe(
                        "Merchant's grandparent business name (Title Case).",
                      ),
                      'grandparent_ticker?': type('string').describe(
                        "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
                      ),
                      'great_grandparent_name?': type('string').describe(
                        "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
                      ),
                      'great_grandparent_ticker?': type('string').describe(
                        "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
                      ),
                      'industry?': type('string').describe(
                        'Industry classification based on GICS/BICS/ICB standards.',
                      ),
                      'industry_group?': type('string').describe(
                        'Industry group classification based on GICS/BICS/ICB standards.',
                      ),
                      listing_status: type('string').describe(
                        'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
                      ),
                      'lookup_name?': type('string').describe(
                        "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
                      ),
                      'normalized_name?': type('string').describe(
                        "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
                      ),
                      'parent_name?': type('string').describe(
                        "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
                      ),
                      'parent_ticker?': type('string').describe(
                        "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
                      ),
                      'sector?': type('string').describe(
                        'Sector classification based on GICS/BICS/ICB standards.',
                      ),
                      'sub_industry?': type('string').describe(
                        'Sub-industry classification based on GICS/BICS/ICB standards.',
                      ),
                      'ticker?': type('string').describe(
                        'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
                      ),
                    }),
                  )
                    .array()
                    .describe('The results for this request.'),
                  status: type("'OK'").describe("The status of this request's response."),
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
                type({
                  error: type('string').describe('A message describing the source of the error.'),
                  request_id: type('string').describe('A request id assigned by the server.'),
                  status: type("'ERROR'").describe("The status of this request's response."),
                }),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['fable'],
    }),
    validator(
      'query',
      type({
        'lookup_name?': 'string',
        'lookup_name.any_of?': 'string',
        'lookup_name.gt?': 'string',
        'lookup_name.gte?': 'string',
        'lookup_name.lt?': 'string',
        'lookup_name.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'listing_status?': "'public' | 'private'",
        'listing_status.any_of?': "'public' | 'private'",
        'active_from?': 'string',
        'active_from.gt?': 'string',
        'active_from.gte?': 'string',
        'active_from.lt?': 'string',
        'active_from.lte?': 'string',
        'active_to?': 'string',
        'active_to.gt?': 'string',
        'active_to.gte?': 'string',
        'active_to.lt?': 'string',
        'active_to.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
