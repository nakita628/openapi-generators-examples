import { t, type UnwrapSchema } from 'elysia'

export const EeModel = {
  assignMsisdnQuery: t.Object({ lang: t.Optional(t.String()) }),
  getEligibleOffersQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  createPinRequestQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  validatePinRequestQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getEePlansQuery: t.Object({ lang: t.Optional(t.String()) }),
  getPlanParams: t.Object({ id: t.String() }),
  getPlanQuery: t.Object({ lang: t.Optional(t.String()) }),
} as const

export type EeModel = { [k in keyof typeof EeModel]: UnwrapSchema<(typeof EeModel)[k]> }
