import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                      v.object({
                        channel: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
                            ),
                          ),
                        ),
                        consumer_type: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
                            ),
                          ),
                        ),
                        eight_day_rolling_category_accounts: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
                            ),
                          ),
                        ),
                        eight_day_rolling_total_accounts: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
                            ),
                          ),
                        ),
                        mcc_group: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Merchant category code group associated with the merchant or payment processor.',
                            ),
                          ),
                        ),
                        merchant_industry: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Industry name based on GICS/BICS/ICB data classification for the merchant.',
                            ),
                          ),
                        ),
                        merchant_ticker: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
                            ),
                          ),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
                            ),
                          ),
                        ),
                        parent_name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
                            ),
                          ),
                        ),
                        published_date: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
                            ),
                          ),
                        ),
                        spend_in_distinct_account_key_count: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
                            ),
                          ),
                        ),
                        spend_in_spend: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
                            ),
                          ),
                        ),
                        spend_in_transaction_count: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description('The count of inbound transactions (refunds, returns).'),
                          ),
                        ),
                        spend_out_distinct_account_key_count: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
                            ),
                          ),
                        ),
                        spend_out_spend: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
                            ),
                          ),
                        ),
                        spend_out_transaction_count: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The count of outbound transactions (purchases, payments).',
                            ),
                          ),
                        ),
                        total_accounts: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
                            ),
                          ),
                        ),
                        total_spend: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
                            ),
                          ),
                        ),
                        total_transactions: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The total count of all transactions (outbound + inbound).',
                            ),
                          ),
                        ),
                        transaction_currency: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
                            ),
                          ),
                        ),
                        transaction_date: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              'The calendar date when the consumer transactions occurred.',
                            ),
                          ),
                        ),
                        twenty_eight_day_rolling_category_accounts: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
                            ),
                          ),
                        ),
                        twenty_eight_day_rolling_total_accounts: v.optional(
                          v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
                            ),
                          ),
                        ),
                        type: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
                            ),
                          ),
                        ),
                        user_country: v.pipe(
                          v.string(),
                          v.description(
                            "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
                          ),
                        ),
                      }),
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
      tags: ['fable'],
    }),
    validator(
      'query',
      v.object({
        transaction_date: v.optional(v.string()),
        'transaction_date.gt': v.optional(v.string()),
        'transaction_date.gte': v.optional(v.string()),
        'transaction_date.lt': v.optional(v.string()),
        'transaction_date.lte': v.optional(v.string()),
        name: v.optional(v.string()),
        'name.any_of': v.optional(v.string()),
        'name.gt': v.optional(v.string()),
        'name.gte': v.optional(v.string()),
        'name.lt': v.optional(v.string()),
        'name.lte': v.optional(v.string()),
        user_country: v.optional(v.picklist(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown'])),
        'user_country.any_of': v.optional(
          v.picklist(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']),
        ),
        channel: v.optional(v.picklist(['online', 'offline', 'bnpl'])),
        'channel.any_of': v.optional(v.picklist(['online', 'offline', 'bnpl'])),
        consumer_type: v.optional(
          v.picklist(['consumer_credit', 'consumer_debit', 'open_banking']),
        ),
        'consumer_type.any_of': v.optional(
          v.picklist(['consumer_credit', 'consumer_debit', 'open_banking']),
        ),
        parent_name: v.optional(v.string()),
        'parent_name.any_of': v.optional(v.string()),
        'parent_name.gt': v.optional(v.string()),
        'parent_name.gte': v.optional(v.string()),
        'parent_name.lt': v.optional(v.string()),
        'parent_name.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'transaction_date.desc'),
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
                      v.object({
                        active_from: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
                            ),
                          ),
                        ),
                        active_to: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
                            ),
                          ),
                        ),
                        category: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
                            ),
                          ),
                        ),
                        grandparent_name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Merchant's grandparent business name (Title Case)."),
                          ),
                        ),
                        grandparent_ticker: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
                            ),
                          ),
                        ),
                        great_grandparent_name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
                            ),
                          ),
                        ),
                        great_grandparent_ticker: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
                            ),
                          ),
                        ),
                        industry: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Industry classification based on GICS/BICS/ICB standards.',
                            ),
                          ),
                        ),
                        industry_group: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Industry group classification based on GICS/BICS/ICB standards.',
                            ),
                          ),
                        ),
                        listing_status: v.pipe(
                          v.string(),
                          v.description(
                            'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
                          ),
                        ),
                        lookup_name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
                            ),
                          ),
                        ),
                        normalized_name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
                            ),
                          ),
                        ),
                        parent_name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
                            ),
                          ),
                        ),
                        parent_ticker: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
                            ),
                          ),
                        ),
                        sector: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Sector classification based on GICS/BICS/ICB standards.',
                            ),
                          ),
                        ),
                        sub_industry: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Sub-industry classification based on GICS/BICS/ICB standards.',
                            ),
                          ),
                        ),
                        ticker: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
                            ),
                          ),
                        ),
                      }),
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
      tags: ['fable'],
    }),
    validator(
      'query',
      v.object({
        lookup_name: v.optional(v.string()),
        'lookup_name.any_of': v.optional(v.string()),
        'lookup_name.gt': v.optional(v.string()),
        'lookup_name.gte': v.optional(v.string()),
        'lookup_name.lt': v.optional(v.string()),
        'lookup_name.lte': v.optional(v.string()),
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        listing_status: v.optional(v.picklist(['public', 'private'])),
        'listing_status.any_of': v.optional(v.picklist(['public', 'private'])),
        active_from: v.optional(v.string()),
        'active_from.gt': v.optional(v.string()),
        'active_from.gte': v.optional(v.string()),
        'active_from.lt': v.optional(v.string()),
        'active_from.lte': v.optional(v.string()),
        active_to: v.optional(v.string()),
        'active_to.gt': v.optional(v.string()),
        'active_to.gte': v.optional(v.string()),
        'active_to.lt': v.optional(v.string()),
        'active_to.lte': v.optional(v.string()),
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
        sort: v.optional(v.string(), 'lookup_name.asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
