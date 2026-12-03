import { t, type UnwrapSchema } from 'elysia'

export const LastChangeModel = {
  GetLastChangesParams: t.Object({
    endpoint: t.UnionEnum(
      [
        'price_target',
        'recommendations',
        'statistics',
        'insider_transactions',
        'profile',
        'mutual_funds_world_summary',
        'mutual_funds_world',
        'institutional_holders',
        'analyst_rating',
        'income_statement',
        'income_statement_quarterly',
        'cash_flow',
        'cash_flow_quarterly',
        'balance_sheet',
        'balance_sheet_quarterly',
        'mutual_funds_list',
        'mutual_funds_world_sustainability',
        'mutual_funds_world_summary',
        'mutual_funds_world_risk',
        'mutual_funds_world_purchase_info',
        'mutual_funds_world_composition',
        'mutual_funds_world_performance',
        'mutual_funds_world',
        'etfs_list',
        'etfs_world',
        'etfs_world_summary',
        'etfs_world_performance',
        'etfs_world_risk',
        'etfs_world_composition',
        'dividends',
        'splits',
        'money_market_funds_world',
      ],
      { default: undefined },
    ),
  }),
  GetLastChangesQuery: t.Object({
    start_date: t.Optional(t.String()),
    symbol: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 30 })),
  }),
} as const

export type LastChangeModel = {
  [k in keyof typeof LastChangeModel]: UnwrapSchema<(typeof LastChangeModel)[k]>
}
