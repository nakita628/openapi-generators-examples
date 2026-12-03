import { t, type UnwrapSchema } from 'elysia'

export const ConsumerSpendingModel = {
  getConsumerSpendingEuV1MerchantAggregatesQuery: t.Object({
    transaction_date: t.Optional(t.String()),
    'transaction_date.gt': t.Optional(t.String()),
    'transaction_date.gte': t.Optional(t.String()),
    'transaction_date.lt': t.Optional(t.String()),
    'transaction_date.lte': t.Optional(t.String()),
    name: t.Optional(t.String()),
    'name.any_of': t.Optional(t.String()),
    'name.gt': t.Optional(t.String()),
    'name.gte': t.Optional(t.String()),
    'name.lt': t.Optional(t.String()),
    'name.lte': t.Optional(t.String()),
    user_country: t.Optional(
      t.UnionEnum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown'], { default: undefined }),
    ),
    'user_country.any_of': t.Optional(
      t.UnionEnum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown'], { default: undefined }),
    ),
    channel: t.Optional(t.UnionEnum(['online', 'offline', 'bnpl'], { default: undefined })),
    'channel.any_of': t.Optional(
      t.UnionEnum(['online', 'offline', 'bnpl'], { default: undefined }),
    ),
    consumer_type: t.Optional(
      t.UnionEnum(['consumer_credit', 'consumer_debit', 'open_banking'], { default: undefined }),
    ),
    'consumer_type.any_of': t.Optional(
      t.UnionEnum(['consumer_credit', 'consumer_debit', 'open_banking'], { default: undefined }),
    ),
    parent_name: t.Optional(t.String()),
    'parent_name.any_of': t.Optional(t.String()),
    'parent_name.gt': t.Optional(t.String()),
    'parent_name.gte': t.Optional(t.String()),
    'parent_name.lt': t.Optional(t.String()),
    'parent_name.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'transaction_date.desc' })),
  }),
  getConsumerSpendingEuV1MerchantAggregatesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        channel: t.Optional(
          t.String({
            description:
              'Transaction channel. Possible values: online, offline, bnpl (buy now pay later platforms such as Scala, Klarna, Zilch).',
          }),
        ),
        consumer_type: t.Optional(
          t.String({
            description:
              'The panel the account is sourced from. Possible values: consumer_credit, consumer_debit, open_banking.',
          }),
        ),
        eight_day_rolling_category_accounts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 8 days. Used for short-term normalization calculations (e.g., spend per 1000 panelists = (total_spend / eight_day_rolling_category_accounts) * 1000).',
          }),
        ),
        eight_day_rolling_total_accounts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 8 days. Provides a baseline for total panel size.',
          }),
        ),
        mcc_group: t.Optional(
          t.String({
            description:
              'Merchant category code group associated with the merchant or payment processor.',
          }),
        ),
        merchant_industry: t.Optional(
          t.String({
            description:
              'Industry name based on GICS/BICS/ICB data classification for the merchant.',
          }),
        ),
        merchant_ticker: t.Optional(
          t.String({
            description:
              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg tickers and they are point in time.',
          }),
        ),
        name: t.Optional(
          t.String({
            description:
              "The merchant or entity name for this aggregate (lowercase). When type is 'merchant', this value can be used as the lookup_name in the merchant-hierarchy endpoint to retrieve full corporate hierarchy details.",
          }),
        ),
        parent_name: t.Optional(
          t.String({
            description:
              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands. Also available in the merchant-hierarchy endpoint for full corporate structure.",
          }),
        ),
        published_date: t.Optional(
          t.Date({
            description:
              'The date when this data version was published. For original data, this is approximately 7 days after transaction_date.',
          }),
        ),
        spend_in_distinct_account_key_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The count of distinct account keys (unique consumer accounts) with inbound transactions.',
          }),
        ),
        spend_in_spend: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The total inbound transaction amount (refunds, returns, credits) in the specified currency for this aggregation. Values are positive, representing money flowing back into consumer accounts.',
          }),
        ),
        spend_in_transaction_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The count of inbound transactions (refunds, returns).',
          }),
        ),
        spend_out_distinct_account_key_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The count of distinct account keys (unique consumer accounts) with outbound transactions.',
          }),
        ),
        spend_out_spend: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The total outbound transaction amount (money spent by consumers) in the specified currency for this aggregation. Values are negative, representing money flowing out of consumer accounts.',
          }),
        ),
        spend_out_transaction_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The count of outbound transactions (purchases, payments).',
          }),
        ),
        total_accounts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The total count of distinct consumer accounts with any transaction activity for this aggregation.',
          }),
        ),
        total_spend: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Sum of spend_out_spend and spend_in_spend. Typically negative (net outflow). A positive value indicates refunds exceeded new spending for this aggregation.',
          }),
        ),
        total_transactions: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The total count of all transactions (outbound + inbound).',
          }),
        ),
        transaction_currency: t.Optional(
          t.String({
            description:
              'ISO currency code for the transaction (base card/account currency). Always EUR or GBP in this dataset. All spend amounts are denominated in this currency.',
          }),
        ),
        transaction_date: t.Optional(
          t.Date({ description: 'The calendar date when the consumer transactions occurred.' }),
        ),
        twenty_eight_day_rolling_category_accounts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The count of unique consumer accounts active for a given country, consumer type, and that transacted in this merchant category (MCC Group) over the prior 28 days. Used for longer-term normalization calculations.',
          }),
        ),
        twenty_eight_day_rolling_total_accounts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The count of unique consumer accounts active for a given country and consumer type that had any transaction activity (across all categories) over the prior 28 days. Provides a longer-term baseline for total panel size.',
          }),
        ),
        type: t.Optional(
          t.String({
            description: "The type of aggregation. Can be 'merchant' or 'payment_processor'.",
          }),
        ),
        user_country: t.String({
          description:
            "Country of consumer's residence (ISO codes). Available countries: UK, DE, FR, ES, IT, AT. Values outside these are mapped to 'unknown'.",
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getConsumerSpendingEuV1MerchantAggregatesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getConsumerSpendingEuV1MerchantHierarchyQuery: t.Object({
    lookup_name: t.Optional(t.String()),
    'lookup_name.any_of': t.Optional(t.String()),
    'lookup_name.gt': t.Optional(t.String()),
    'lookup_name.gte': t.Optional(t.String()),
    'lookup_name.lt': t.Optional(t.String()),
    'lookup_name.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    listing_status: t.Optional(t.UnionEnum(['public', 'private'], { default: undefined })),
    'listing_status.any_of': t.Optional(t.UnionEnum(['public', 'private'], { default: undefined })),
    active_from: t.Optional(t.String()),
    'active_from.gt': t.Optional(t.String()),
    'active_from.gte': t.Optional(t.String()),
    'active_from.lt': t.Optional(t.String()),
    'active_from.lte': t.Optional(t.String()),
    active_to: t.Optional(t.String()),
    'active_to.gt': t.Optional(t.String()),
    'active_to.gte': t.Optional(t.String()),
    'active_to.lt': t.Optional(t.String()),
    'active_to.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'lookup_name.asc' })),
  }),
  getConsumerSpendingEuV1MerchantHierarchyResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        active_from: t.Optional(
          t.Date({
            description:
              'Date this merchant hierarchy mapping became applicable. A value of 0001-01-01 indicates no known start date. Use with active_to to match against transaction_date from the merchant-aggregates endpoint to perform point-in-time queries.',
          }),
        ),
        active_to: t.Optional(
          t.Date({
            description:
              'Date after which this merchant hierarchy mapping is no longer applicable due to a corporate action. A value of 9999-12-31 indicates the mapping is currently active.',
          }),
        ),
        category: t.Optional(
          t.String({
            description:
              "Merchant category assigned by the data provider (Title Case, e.g., 'Groceries', 'General Merchandise', 'Travel'). Values are managed by the data provider and may expand over time.",
          }),
        ),
        grandparent_name: t.Optional(
          t.String({ description: "Merchant's grandparent business name (Title Case)." }),
        ),
        grandparent_ticker: t.Optional(
          t.String({
            description:
              "Stock ticker of the merchant's grandparent company. Uses Bloomberg standard.",
          }),
        ),
        great_grandparent_name: t.Optional(
          t.String({
            description:
              "Merchant's great-grandparent business name (Title Case, top-level corporate entity).",
          }),
        ),
        great_grandparent_ticker: t.Optional(
          t.String({
            description:
              "Stock ticker of the merchant's great-grandparent company (top-level corporate entity). Uses Bloomberg standard.",
          }),
        ),
        industry: t.Optional(
          t.String({ description: 'Industry classification based on GICS/BICS/ICB standards.' }),
        ),
        industry_group: t.Optional(
          t.String({
            description: 'Industry group classification based on GICS/BICS/ICB standards.',
          }),
        ),
        listing_status: t.String({
          description:
            'Whether the merchant is a publicly listed company or private. Possible values: public, private.',
        }),
        lookup_name: t.Optional(
          t.String({
            description:
              "Lowercase merchant tag used for joining with the merchant-aggregates endpoint name field (e.g., 'asda', 'amazon').",
          }),
        ),
        normalized_name: t.Optional(
          t.String({
            description:
              "Cleaned, standardized merchant display name (Title Case, e.g., 'Asda', 'Amazon').",
          }),
        ),
        parent_name: t.Optional(
          t.String({
            description:
              "Merchant's parent business name (Title Case). Useful for aggregating transactions across subsidiary brands.",
          }),
        ),
        parent_ticker: t.Optional(
          t.String({
            description: "Stock ticker of the merchant's parent company. Uses Bloomberg standard.",
          }),
        ),
        sector: t.Optional(
          t.String({ description: 'Sector classification based on GICS/BICS/ICB standards.' }),
        ),
        sub_industry: t.Optional(
          t.String({
            description: 'Sub-industry classification based on GICS/BICS/ICB standards.',
          }),
        ),
        ticker: t.Optional(
          t.String({
            description:
              'Stock ticker associated with the merchant (~250 US public companies mapped). Uses Bloomberg standard.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getConsumerSpendingEuV1MerchantHierarchyResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type ConsumerSpendingModel = {
  [k in keyof typeof ConsumerSpendingModel]: UnwrapSchema<(typeof ConsumerSpendingModel)[k]>
}
