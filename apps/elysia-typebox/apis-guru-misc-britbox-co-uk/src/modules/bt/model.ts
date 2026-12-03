import { t, type UnwrapSchema } from 'elysia'

export const BtModel = {
  getPlanByTokenParams: t.Object({ token: t.String() }),
  getPlanByTokenQuery: t.Object({ lang: t.Optional(t.String()) }),
  getPlansQuery: t.Object({ lang: t.Optional(t.String()) }),
  assignTokenQuery: t.Object({ lang: t.Optional(t.String()) }),
  checkUserTokenQuery: t.Object({
    id: t.String(),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type BtModel = { [k in keyof typeof BtModel]: UnwrapSchema<(typeof BtModel)[k]> }
