import { t, type UnwrapSchema } from 'elysia'

export const AliasesModel = {
  aliasesListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'filter[alias]': t.Optional(t.String()),
    'filter[ip]': t.Optional(t.String()),
    'filter[capture_id]': t.Optional(t.String()),
  }),
  aliasesUpdateParams: t.Object({ aliasId: t.String() }),
  aliasesDeleteParams: t.Object({ aliasId: t.String() }),
} as const

export type AliasesModel = {
  [k in keyof typeof AliasesModel]: UnwrapSchema<(typeof AliasesModel)[k]>
}
