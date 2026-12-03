import { t, type UnwrapSchema } from 'elysia'

export const ScriptsModel = {
  scriptsListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'filter[profile]': t.Optional(t.String()),
    'filter[type]': t.Optional(t.String()),
  }),
  scriptsGetParams: t.Object({ scriptId: t.String() }),
  scriptsUpdateParams: t.Object({ scriptId: t.String() }),
  scriptsDeleteParams: t.Object({ scriptId: t.String() }),
} as const

export type ScriptsModel = {
  [k in keyof typeof ScriptsModel]: UnwrapSchema<(typeof ScriptsModel)[k]>
}
