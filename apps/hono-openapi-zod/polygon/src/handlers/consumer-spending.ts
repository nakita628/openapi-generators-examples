import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                        channel: z
                          .string()
                          .meta({
                            description:
                              'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
                          })
                          .exactOptional(),
                        consumer_type: z
                          .string()
                          .meta({
                            description:
                              'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
                          })
                          .exactOptional(),
                        eight_day_rolling_category_accounts: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
                          })
                          .exactOptional(),
                        eight_day_rolling_total_accounts: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
                          })
                          .exactOptional(),
                        mcc_group: z
                          .string()
                          .meta({
                            description:
                              'Merchant category code group associated with the merchant or payment processor.',
                          })
                          .exactOptional(),
                        merchant_industry: z
                          .string()
                          .meta({
                            description:
                              'Industry name based on GICS/BICS/ICB data classification for the merchant.',
                          })
                          .exactOptional(),
                        merchant_ticker: z
                          .string()
                          .meta({
                            description:
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description:
                              "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
                          })
                          .exactOptional(),
                        parent_name: z
                          .string()
                          .meta({
                            description:
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
                          })
                          .exactOptional(),
                        published_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
                          })
                          .exactOptional(),
                        spend_in_distinct_account_key_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
                          })
                          .exactOptional(),
                        spend_in_spend: z
                          .number()
                          .meta({
                            description:
                              'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
                          })
                          .exactOptional(),
                        spend_in_transaction_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The count of inbound transactions (refunds, returns).',
                          })
                          .exactOptional(),
                        spend_out_distinct_account_key_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
                          })
                          .exactOptional(),
                        spend_out_spend: z
                          .number()
                          .meta({
                            description:
                              'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
                          })
                          .exactOptional(),
                        spend_out_transaction_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The count of outbound transactions (purchases, payments).',
                          })
                          .exactOptional(),
                        total_accounts: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
                          })
                          .exactOptional(),
                        total_spend: z
                          .number()
                          .meta({
                            description:
                              'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
                          })
                          .exactOptional(),
                        total_transactions: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The total count of all transactions (outbound + inbound).',
                          })
                          .exactOptional(),
                        transaction_currency: z
                          .string()
                          .meta({
                            description:
                              'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
                          })
                          .exactOptional(),
                        transaction_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The calendar date when the consumer transactions occurred.',
                          })
                          .exactOptional(),
                        twenty_eight_day_rolling_category_accounts: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
                          })
                          .exactOptional(),
                        twenty_eight_day_rolling_total_accounts: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
                          })
                          .exactOptional(),
                        user_country: z
                          .string()
                          .meta({
                            description:
                              "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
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
      tags: ['fable'],
    }),
    validator(
      'query',
      z.object({
        transaction_date: z.string().exactOptional(),
        'transaction_date.gt': z.string().exactOptional(),
        'transaction_date.gte': z.string().exactOptional(),
        'transaction_date.lt': z.string().exactOptional(),
        'transaction_date.lte': z.string().exactOptional(),
        name: z.string().exactOptional(),
        'name.any_of': z.string().exactOptional(),
        'name.gt': z.string().exactOptional(),
        'name.gte': z.string().exactOptional(),
        'name.lt': z.string().exactOptional(),
        'name.lte': z.string().exactOptional(),
        user_country: z.enum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']).exactOptional(),
        'user_country.any_of': z
          .enum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown'])
          .exactOptional(),
        channel: z.enum(['online', 'offline', 'bnpl']).exactOptional(),
        'channel.any_of': z.enum(['online', 'offline', 'bnpl']).exactOptional(),
        consumer_type: z
          .enum(['consumer_credit', 'consumer_debit', 'open_banking'])
          .exactOptional(),
        'consumer_type.any_of': z
          .enum(['consumer_credit', 'consumer_debit', 'open_banking'])
          .exactOptional(),
        parent_name: z.string().exactOptional(),
        'parent_name.any_of': z.string().exactOptional(),
        'parent_name.gt': z.string().exactOptional(),
        'parent_name.gte': z.string().exactOptional(),
        'parent_name.lt': z.string().exactOptional(),
        'parent_name.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('transaction_date.desc').exactOptional(),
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
                        active_from: z.iso
                          .date()
                          .meta({
                            description:
                              'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
                          })
                          .exactOptional(),
                        active_to: z.iso
                          .date()
                          .meta({
                            description:
                              'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
                          })
                          .exactOptional(),
                        category: z
                          .string()
                          .meta({
                            description:
                              "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
                          })
                          .exactOptional(),
                        grandparent_name: z
                          .string()
                          .meta({
                            description: "Merchant's grandparent business name (Title Case).",
                          })
                          .exactOptional(),
                        grandparent_ticker: z
                          .string()
                          .meta({
                            description:
                              "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
                          })
                          .exactOptional(),
                        great_grandparent_name: z
                          .string()
                          .meta({
                            description:
                              "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
                          })
                          .exactOptional(),
                        great_grandparent_ticker: z
                          .string()
                          .meta({
                            description:
                              "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
                          })
                          .exactOptional(),
                        industry: z
                          .string()
                          .meta({
                            description:
                              'Industry classification based on GICS/BICS/ICB standards.',
                          })
                          .exactOptional(),
                        industry_group: z
                          .string()
                          .meta({
                            description:
                              'Industry group classification based on GICS/BICS/ICB standards.',
                          })
                          .exactOptional(),
                        listing_status: z
                          .string()
                          .meta({
                            description:
                              'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
                          }),
                        lookup_name: z
                          .string()
                          .meta({
                            description:
                              "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
                          })
                          .exactOptional(),
                        normalized_name: z
                          .string()
                          .meta({
                            description:
                              "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
                          })
                          .exactOptional(),
                        parent_name: z
                          .string()
                          .meta({
                            description:
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
                          })
                          .exactOptional(),
                        parent_ticker: z
                          .string()
                          .meta({
                            description:
                              "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
                          })
                          .exactOptional(),
                        sector: z
                          .string()
                          .meta({
                            description: 'Sector classification based on GICS/BICS/ICB standards.',
                          })
                          .exactOptional(),
                        sub_industry: z
                          .string()
                          .meta({
                            description:
                              'Sub-industry classification based on GICS/BICS/ICB standards.',
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({
                            description:
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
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
      tags: ['fable'],
    }),
    validator(
      'query',
      z.object({
        lookup_name: z.string().exactOptional(),
        'lookup_name.any_of': z.string().exactOptional(),
        'lookup_name.gt': z.string().exactOptional(),
        'lookup_name.gte': z.string().exactOptional(),
        'lookup_name.lt': z.string().exactOptional(),
        'lookup_name.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        listing_status: z.enum(['public', 'private']).exactOptional(),
        'listing_status.any_of': z.enum(['public', 'private']).exactOptional(),
        active_from: z.string().exactOptional(),
        'active_from.gt': z.string().exactOptional(),
        'active_from.gte': z.string().exactOptional(),
        'active_from.lt': z.string().exactOptional(),
        'active_from.lte': z.string().exactOptional(),
        active_to: z.string().exactOptional(),
        'active_to.gt': z.string().exactOptional(),
        'active_to.gte': z.string().exactOptional(),
        'active_to.lt': z.string().exactOptional(),
        'active_to.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('lookup_name.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
