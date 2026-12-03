import { t, type UnwrapSchema } from 'elysia'

export const MagazinesModel = {
  getMagazinesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['mal_id', 'name', 'count'], {
        description: 'Order by magazine data',
        default: undefined,
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['desc', 'asc'], {
        description: 'Search query sort direction',
        default: undefined,
      }),
    ),
    letter: t.Optional(t.String()),
  }),
} as const

export type MagazinesModel = {
  [k in keyof typeof MagazinesModel]: UnwrapSchema<(typeof MagazinesModel)[k]>
}
