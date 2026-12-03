import { t, type UnwrapSchema } from 'elysia'

export const MappingsModel = {
  mappingsListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'filter[profile]': t.Optional(t.String()),
    'filter[hepid]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'filter[hep_alias]': t.Optional(t.String()),
  }),
  mappingsGetParams: t.Object({ mappingId: t.String() }),
  mappingsUpdateParams: t.Object({ mappingId: t.String() }),
  mappingsDeleteParams: t.Object({ mappingId: t.String() }),
  mappingsFieldsListQuery: t.Object({
    hepid: t.Integer({ maximum: 9007199254740991 }),
    profile: t.String(),
  }),
} as const

export type MappingsModel = {
  [k in keyof typeof MappingsModel]: UnwrapSchema<(typeof MappingsModel)[k]>
}
