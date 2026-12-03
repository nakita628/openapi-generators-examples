import { t, type UnwrapSchema } from 'elysia'

export const HepsubsModel = {
  hepsubsListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'filter[profile]': t.Optional(t.String()),
    'filter[hepid]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'filter[hep_alias]': t.Optional(t.String()),
  }),
  hepsubsGetParams: t.Object({ hepsubId: t.String() }),
  hepsubsUpdateParams: t.Object({ hepsubId: t.String() }),
  hepsubsDeleteParams: t.Object({ hepsubId: t.String() }),
} as const

export type HepsubsModel = {
  [k in keyof typeof HepsubsModel]: UnwrapSchema<(typeof HepsubsModel)[k]>
}
