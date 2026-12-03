import { t, type UnwrapSchema } from 'elysia'

export const V1beta1Model = {
  SubscribeToCorporateActionsEventsSSEQuery: t.Object({
    type: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'capital_gains_distribution_corporateaction_event',
            'cash_dividend_corporateaction_event',
            'cash_merger_corporateaction_event',
            'equity_partial_call_corporateaction_event',
            'forward_split_corporateaction_event',
            'name_change_corporateaction_event',
            'redemption_corporateaction_event',
            'reorganization_corporateaction_event',
            'reverse_split_corporateaction_event',
            'rights_distribution_corporateaction_event',
            'spin_off_corporateaction_event',
            'stock_and_cash_merger_corporateaction_event',
            'stock_dividend_corporateaction_event',
            'stock_merger_corporateaction_event',
            'unit_split_corporateaction_event',
            'worthless_removal_corporateaction_event',
          ],
          {
            description:
              'Discriminator that determines the shape of the `ca` field on a\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\n\nEach value corresponds to a per-type payload schema:\n\n| `event_type` | `ca` schema |\n| --- | --- |\n| `capital_gains_distribution_corporateaction_event` | [`ca_event_capital_gains_distribution`](#/components/schemas/ca_event_capital_gains_distribution) |\n| `cash_dividend_corporateaction_event` | [`ca_event_cash_dividend`](#/components/schemas/ca_event_cash_dividend) |\n| `cash_merger_corporateaction_event` | [`ca_event_cash_merger`](#/components/schemas/ca_event_cash_merger) |\n| `equity_partial_call_corporateaction_event` | [`ca_event_equity_partial_call`](#/components/schemas/ca_event_equity_partial_call) |\n| `forward_split_corporateaction_event` | [`ca_event_forward_split`](#/components/schemas/ca_event_forward_split) |\n| `name_change_corporateaction_event` | [`ca_event_name_change`](#/components/schemas/ca_event_name_change) |\n| `redemption_corporateaction_event` | [`ca_event_redemption`](#/components/schemas/ca_event_redemption) |\n| `reorganization_corporateaction_event` | [`ca_event_reorganization`](#/components/schemas/ca_event_reorganization) |\n| `reverse_split_corporateaction_event` | [`ca_event_reverse_split`](#/components/schemas/ca_event_reverse_split) |\n| `rights_distribution_corporateaction_event` | [`ca_event_rights_distribution`](#/components/schemas/ca_event_rights_distribution) |\n| `spin_off_corporateaction_event` | [`ca_event_spin_off`](#/components/schemas/ca_event_spin_off) |\n| `stock_and_cash_merger_corporateaction_event` | [`ca_event_stock_and_cash_merger`](#/components/schemas/ca_event_stock_and_cash_merger) |\n| `stock_dividend_corporateaction_event` | [`ca_event_stock_dividend`](#/components/schemas/ca_event_stock_dividend) |\n| `stock_merger_corporateaction_event` | [`ca_event_stock_merger`](#/components/schemas/ca_event_stock_merger) |\n| `unit_split_corporateaction_event` | [`ca_event_unit_split`](#/components/schemas/ca_event_unit_split) |\n| `worthless_removal_corporateaction_event` | [`ca_event_worthless_removal`](#/components/schemas/ca_event_worthless_removal) |\n',
            default: undefined,
          },
        ),
      ),
    ),
    region: t.Optional(t.UnionEnum(['all', 'us', 'non_us'], { default: 'all' })),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    since_id: t.Optional(
      t.String({
        pattern:
          '^(?=(?:^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$))[\\s\\S]*?(?:^[0-7][0-9A-HJKMNP-TV-Z]{25}$)',
        examples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'],
        description:
          'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
      }),
    ),
    until_id: t.Optional(
      t.String({
        pattern:
          '^(?=(?:^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$))[\\s\\S]*?(?:^[0-7][0-9A-HJKMNP-TV-Z]{25}$)',
        examples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'],
        description:
          'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
      }),
    ),
  }),
  SubscribeToCorporateActionsEventsSSEHeaders: t.Object({
    'last-event-id': t.Optional(
      t.String({
        pattern:
          '^(?=(?:^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$))[\\s\\S]*?(?:^[0-7][0-9A-HJKMNP-TV-Z]{25}$)',
        examples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'],
        description:
          'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
      }),
    ),
  }),
  FixedIncomeLatestPricesQuery: t.Object({ isins: t.String() }),
  FixedIncomeLatestQuotesQuery: t.Object({
    isins: t.String(),
    trade_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  LogosParams: t.Object({ symbol: t.String() }),
  LogosQuery: t.Object({ placeholder: t.Optional(t.Boolean({ default: true })) }),
  NewsQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    symbols: t.Optional(t.String({ example: 'AAPL,TSLA,BTCUSD' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    include_content: t.Optional(t.Boolean()),
    exclude_contentless: t.Optional(t.Boolean()),
    page_token: t.Optional(t.String()),
  }),
  optionBarsQuery: t.Object({
    symbols: t.String(),
    timeframe: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  OptionMetaConditionsParams: t.Object({
    ticktype: t.UnionEnum(['trade', 'quote'], { default: undefined }),
  }),
  OptionLatestQuotesQuery: t.Object({
    symbols: t.String(),
    feed: t.Optional(t.UnionEnum(['opra', 'indicative'], { default: 'opra' })),
  }),
  OptionSnapshotsQuery: t.Object({
    symbols: t.String(),
    feed: t.Optional(t.UnionEnum(['opra', 'indicative'], { default: 'opra' })),
    updated_since: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    page_token: t.Optional(t.String()),
  }),
  OptionChainParams: t.Object({ underlying_symbol: t.String() }),
  OptionChainQuery: t.Object({
    feed: t.Optional(t.UnionEnum(['opra', 'indicative'], { default: 'opra' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    updated_since: t.Optional(t.Date()),
    page_token: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    strike_price_gte: t.Optional(t.Number({ format: 'double' })),
    strike_price_lte: t.Optional(t.Number({ format: 'double' })),
    expiration_date: t.Optional(t.Date()),
    expiration_date_gte: t.Optional(t.Date()),
    expiration_date_lte: t.Optional(t.Date()),
    root_symbol: t.Optional(t.String()),
  }),
  OptionTradesQuery: t.Object({
    symbols: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  OptionLatestTradesQuery: t.Object({
    symbols: t.String(),
    feed: t.Optional(t.UnionEnum(['opra', 'indicative'], { default: 'opra' })),
  }),
  MoversParams: t.Object({
    market_type: t.UnionEnum(['stocks', 'crypto'], {
      description: 'Market type (stocks or crypto).',
      default: undefined,
    }),
  }),
  MoversQuery: t.Object({
    top: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 10 })),
  }),
  MostActivesQuery: t.Object({
    by: t.Optional(t.UnionEnum(['volume', 'trades'], { default: 'volume' })),
    top: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
} as const

export type V1beta1Model = {
  [k in keyof typeof V1beta1Model]: UnwrapSchema<(typeof V1beta1Model)[k]>
}
