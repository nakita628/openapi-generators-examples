import { t, type UnwrapSchema } from 'elysia'

export const IntegrationsModel = {
  grafanaFoldersListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  grafanaDashboardGetParams: t.Object({ uid: t.String() }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
