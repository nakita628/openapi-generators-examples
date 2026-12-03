import { t, type UnwrapSchema } from 'elysia'

export const IpaliasesModel = {
  ipaliasesListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'filter[alias]': t.Optional(t.String()),
    'filter[ip]': t.Optional(t.String()),
    'filter[capture_id]': t.Optional(t.String()),
  }),
  ipaliasesUpdateParams: t.Object({ aliasId: t.String() }),
  ipaliasesDeleteParams: t.Object({ aliasId: t.String() }),
} as const

export type IpaliasesModel = {
  [k in keyof typeof IpaliasesModel]: UnwrapSchema<(typeof IpaliasesModel)[k]>
}
