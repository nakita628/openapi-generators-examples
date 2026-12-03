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
                        channel: Type.Optional(
                          Type.String({
                            description:
                              'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
                          }),
                        ),
                        consumer_type: Type.Optional(
                          Type.String({
                            description:
                              'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
                          }),
                        ),
                        eight_day_rolling_category_accounts: Type.Optional(
                          Type.Integer({
                            description:
                              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
                          }),
                        ),
                        eight_day_rolling_total_accounts: Type.Optional(
                          Type.Integer({
                            description:
                              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
                          }),
                        ),
                        mcc_group: Type.Optional(
                          Type.String({
                            description:
                              'Merchant category code group associated with the merchant or payment processor.',
                          }),
                        ),
                        merchant_industry: Type.Optional(
                          Type.String({
                            description:
                              'Industry name based on GICS/BICS/ICB data classification for the merchant.',
                          }),
                        ),
                        merchant_ticker: Type.Optional(
                          Type.String({
                            description:
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description:
                              "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
                          }),
                        ),
                        parent_name: Type.Optional(
                          Type.String({
                            description:
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
                          }),
                        ),
                        published_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
                          }),
                        ),
                        spend_in_distinct_account_key_count: Type.Optional(
                          Type.Integer({
                            description:
                              'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
                          }),
                        ),
                        spend_in_spend: Type.Optional(
                          Type.Number({
                            description:
                              'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
                          }),
                        ),
                        spend_in_transaction_count: Type.Optional(
                          Type.Integer({
                            description: 'The count of inbound transactions (refunds, returns).',
                          }),
                        ),
                        spend_out_distinct_account_key_count: Type.Optional(
                          Type.Integer({
                            description:
                              'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
                          }),
                        ),
                        spend_out_spend: Type.Optional(
                          Type.Number({
                            description:
                              'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
                          }),
                        ),
                        spend_out_transaction_count: Type.Optional(
                          Type.Integer({
                            description:
                              'The count of outbound transactions (purchases, payments).',
                          }),
                        ),
                        total_accounts: Type.Optional(
                          Type.Integer({
                            description:
                              'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
                          }),
                        ),
                        total_spend: Type.Optional(
                          Type.Number({
                            description:
                              'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
                          }),
                        ),
                        total_transactions: Type.Optional(
                          Type.Integer({
                            description:
                              'The total count of all transactions (outbound + inbound).',
                          }),
                        ),
                        transaction_currency: Type.Optional(
                          Type.String({
                            description:
                              'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
                          }),
                        ),
                        transaction_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The calendar date when the consumer transactions occurred.',
                          }),
                        ),
                        twenty_eight_day_rolling_category_accounts: Type.Optional(
                          Type.Integer({
                            description:
                              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
                          }),
                        ),
                        twenty_eight_day_rolling_total_accounts: Type.Optional(
                          Type.Integer({
                            description:
                              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
                          }),
                        ),
                        type: Type.Optional(
                          Type.String({
                            description:
                              "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
                          }),
                        ),
                        user_country: Type.String({
                          description:
                            "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
                        }),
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
      tags: ['fable'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          transaction_date: Type.Optional(Type.String()),
          'transaction_date.gt': Type.Optional(Type.String()),
          'transaction_date.gte': Type.Optional(Type.String()),
          'transaction_date.lt': Type.Optional(Type.String()),
          'transaction_date.lte': Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          'name.any_of': Type.Optional(Type.String()),
          'name.gt': Type.Optional(Type.String()),
          'name.gte': Type.Optional(Type.String()),
          'name.lt': Type.Optional(Type.String()),
          'name.lte': Type.Optional(Type.String()),
          user_country: Type.Optional(
            Type.Union([
              Type.Literal('UK'),
              Type.Literal('DE'),
              Type.Literal('FR'),
              Type.Literal('ES'),
              Type.Literal('IT'),
              Type.Literal('AT'),
              Type.Literal('unknown'),
            ]),
          ),
          'user_country.any_of': Type.Optional(
            Type.Union([
              Type.Literal('UK'),
              Type.Literal('DE'),
              Type.Literal('FR'),
              Type.Literal('ES'),
              Type.Literal('IT'),
              Type.Literal('AT'),
              Type.Literal('unknown'),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([Type.Literal('online'), Type.Literal('offline'), Type.Literal('bnpl')]),
          ),
          'channel.any_of': Type.Optional(
            Type.Union([Type.Literal('online'), Type.Literal('offline'), Type.Literal('bnpl')]),
          ),
          consumer_type: Type.Optional(
            Type.Union([
              Type.Literal('consumer_credit'),
              Type.Literal('consumer_debit'),
              Type.Literal('open_banking'),
            ]),
          ),
          'consumer_type.any_of': Type.Optional(
            Type.Union([
              Type.Literal('consumer_credit'),
              Type.Literal('consumer_debit'),
              Type.Literal('open_banking'),
            ]),
          ),
          parent_name: Type.Optional(Type.String()),
          'parent_name.any_of': Type.Optional(Type.String()),
          'parent_name.gt': Type.Optional(Type.String()),
          'parent_name.gte': Type.Optional(Type.String()),
          'parent_name.lt': Type.Optional(Type.String()),
          'parent_name.lte': Type.Optional(Type.String()),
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
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'transaction_date.desc' })),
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
                        active_from: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
                          }),
                        ),
                        active_to: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
                          }),
                        ),
                        category: Type.Optional(
                          Type.String({
                            description:
                              "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
                          }),
                        ),
                        grandparent_name: Type.Optional(
                          Type.String({
                            description: "Merchant's grandparent business name (Title Case).",
                          }),
                        ),
                        grandparent_ticker: Type.Optional(
                          Type.String({
                            description:
                              "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
                          }),
                        ),
                        great_grandparent_name: Type.Optional(
                          Type.String({
                            description:
                              "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
                          }),
                        ),
                        great_grandparent_ticker: Type.Optional(
                          Type.String({
                            description:
                              "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
                          }),
                        ),
                        industry: Type.Optional(
                          Type.String({
                            description:
                              'Industry classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        industry_group: Type.Optional(
                          Type.String({
                            description:
                              'Industry group classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        listing_status: Type.String({
                          description:
                            'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
                        }),
                        lookup_name: Type.Optional(
                          Type.String({
                            description:
                              "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
                          }),
                        ),
                        normalized_name: Type.Optional(
                          Type.String({
                            description:
                              "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
                          }),
                        ),
                        parent_name: Type.Optional(
                          Type.String({
                            description:
                              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
                          }),
                        ),
                        parent_ticker: Type.Optional(
                          Type.String({
                            description:
                              "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
                          }),
                        ),
                        sector: Type.Optional(
                          Type.String({
                            description: 'Sector classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        sub_industry: Type.Optional(
                          Type.String({
                            description:
                              'Sub-industry classification based on GICS/BICS/ICB standards.',
                          }),
                        ),
                        ticker: Type.Optional(
                          Type.String({
                            description:
                              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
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
      tags: ['fable'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lookup_name: Type.Optional(Type.String()),
          'lookup_name.any_of': Type.Optional(Type.String()),
          'lookup_name.gt': Type.Optional(Type.String()),
          'lookup_name.gte': Type.Optional(Type.String()),
          'lookup_name.lt': Type.Optional(Type.String()),
          'lookup_name.lte': Type.Optional(Type.String()),
          ticker: Type.Optional(Type.String()),
          'ticker.any_of': Type.Optional(Type.String()),
          'ticker.gt': Type.Optional(Type.String()),
          'ticker.gte': Type.Optional(Type.String()),
          'ticker.lt': Type.Optional(Type.String()),
          'ticker.lte': Type.Optional(Type.String()),
          listing_status: Type.Optional(
            Type.Union([Type.Literal('public'), Type.Literal('private')]),
          ),
          'listing_status.any_of': Type.Optional(
            Type.Union([Type.Literal('public'), Type.Literal('private')]),
          ),
          active_from: Type.Optional(Type.String()),
          'active_from.gt': Type.Optional(Type.String()),
          'active_from.gte': Type.Optional(Type.String()),
          'active_from.lt': Type.Optional(Type.String()),
          'active_from.lte': Type.Optional(Type.String()),
          active_to: Type.Optional(Type.String()),
          'active_to.gt': Type.Optional(Type.String()),
          'active_to.gte': Type.Optional(Type.String()),
          'active_to.lt': Type.Optional(Type.String()),
          'active_to.lte': Type.Optional(Type.String()),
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
          sort: Type.Optional(Type.String({ default: 'lookup_name.asc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
