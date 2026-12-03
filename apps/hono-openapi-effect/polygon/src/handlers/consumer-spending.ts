import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        channel: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
                          }),
                        ),
                        consumer_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
                          }),
                        ),
                        eight_day_rolling_category_accounts: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
                            }),
                        ),
                        eight_day_rolling_total_accounts: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
                            }),
                        ),
                        mcc_group: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Merchant category code group associated with the merchant or payment processor.',
                          }),
                        ),
                        merchant_industry: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Industry name based on GICS/BICS/ICB data classification for the merchant.',
                          }),
                        ),
                        merchant_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
                          }),
                        ),
                        parent_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
                          }),
                        ),
                        published_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
                          }),
                        ),
                        spend_in_distinct_account_key_count: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
                            }),
                        ),
                        spend_in_spend: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
                          }),
                        ),
                        spend_in_transaction_count: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'The count of inbound transactions (refunds, returns).',
                            }),
                        ),
                        spend_out_distinct_account_key_count: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
                            }),
                        ),
                        spend_out_spend: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
                          }),
                        ),
                        spend_out_transaction_count: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The count of outbound transactions (purchases, payments).',
                            }),
                        ),
                        total_accounts: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
                            }),
                        ),
                        total_spend: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
                          }),
                        ),
                        total_transactions: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The total count of all transactions (outbound + inbound).',
                            }),
                        ),
                        transaction_currency: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
                          }),
                        ),
                        transaction_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The calendar date when the consumer transactions occurred.',
                          }),
                        ),
                        twenty_eight_day_rolling_category_accounts: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
                            }),
                        ),
                        twenty_eight_day_rolling_total_accounts: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
                            }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
                          }),
                        ),
                        user_country: Schema.String.annotate({
                          description:
                            "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
                        }),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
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
      tags: ['fable'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_date: Schema.optionalKey(Schema.String),
          'transaction_date.gt': Schema.optionalKey(Schema.String),
          'transaction_date.gte': Schema.optionalKey(Schema.String),
          'transaction_date.lt': Schema.optionalKey(Schema.String),
          'transaction_date.lte': Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          'name.any_of': Schema.optionalKey(Schema.String),
          'name.gt': Schema.optionalKey(Schema.String),
          'name.gte': Schema.optionalKey(Schema.String),
          'name.lt': Schema.optionalKey(Schema.String),
          'name.lte': Schema.optionalKey(Schema.String),
          user_country: Schema.optionalKey(
            Schema.Literals(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']),
          ),
          'user_country.any_of': Schema.optionalKey(
            Schema.Literals(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']),
          ),
          channel: Schema.optionalKey(Schema.Literals(['online', 'offline', 'bnpl'])),
          'channel.any_of': Schema.optionalKey(Schema.Literals(['online', 'offline', 'bnpl'])),
          consumer_type: Schema.optionalKey(
            Schema.Literals(['consumer_credit', 'consumer_debit', 'open_banking']),
          ),
          'consumer_type.any_of': Schema.optionalKey(
            Schema.Literals(['consumer_credit', 'consumer_debit', 'open_banking']),
          ),
          parent_name: Schema.optionalKey(Schema.String),
          'parent_name.any_of': Schema.optionalKey(Schema.String),
          'parent_name.gt': Schema.optionalKey(Schema.String),
          'parent_name.gte': Schema.optionalKey(Schema.String),
          'parent_name.lt': Schema.optionalKey(Schema.String),
          'parent_name.lte': Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(5000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('transaction_date.desc')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        active_from: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
                          }),
                        ),
                        active_to: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
                          }),
                        ),
                        category: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
                          }),
                        ),
                        grandparent_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "Merchant's grandparent business name (Title Case).",
                          }),
                        ),
                        grandparent_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
                          }),
                        ),
                        great_grandparent_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
                          }),
                        ),
                        great_grandparent_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
                          }),
                        ),
                        industry: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Industry classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        industry_group: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Industry group classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        listing_status: Schema.String.annotate({
                          description:
                            'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
                        }),
                        lookup_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
                          }),
                        ),
                        normalized_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
                          }),
                        ),
                        parent_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
                          }),
                        ),
                        parent_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
                          }),
                        ),
                        sector: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Sector classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        sub_industry: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Sub-industry classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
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
      tags: ['fable'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lookup_name: Schema.optionalKey(Schema.String),
          'lookup_name.any_of': Schema.optionalKey(Schema.String),
          'lookup_name.gt': Schema.optionalKey(Schema.String),
          'lookup_name.gte': Schema.optionalKey(Schema.String),
          'lookup_name.lt': Schema.optionalKey(Schema.String),
          'lookup_name.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          listing_status: Schema.optionalKey(Schema.Literals(['public', 'private'])),
          'listing_status.any_of': Schema.optionalKey(Schema.Literals(['public', 'private'])),
          active_from: Schema.optionalKey(Schema.String),
          'active_from.gt': Schema.optionalKey(Schema.String),
          'active_from.gte': Schema.optionalKey(Schema.String),
          'active_from.lt': Schema.optionalKey(Schema.String),
          'active_from.lte': Schema.optionalKey(Schema.String),
          active_to: Schema.optionalKey(Schema.String),
          'active_to.gt': Schema.optionalKey(Schema.String),
          'active_to.gte': Schema.optionalKey(Schema.String),
          'active_to.lt': Schema.optionalKey(Schema.String),
          'active_to.lte': Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('lookup_name.asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
