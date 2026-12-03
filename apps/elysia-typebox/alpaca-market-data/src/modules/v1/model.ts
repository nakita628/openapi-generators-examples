import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  CorporateActionsQuery: t.Object({
    symbols: t.Optional(t.String()),
    cusips: t.Optional(t.String()),
    types: t.Optional(t.String()),
    region: t.Optional(
      t.UnionEnum(['us', 'non_us', 'all'], {
        description:
          'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
        default: 'us',
      }),
    ),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ids: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    data_quality: t.Optional(
      t.UnionEnum(['complete', 'all'], {
        description:
          'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
        default: 'complete',
      }),
    ),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
