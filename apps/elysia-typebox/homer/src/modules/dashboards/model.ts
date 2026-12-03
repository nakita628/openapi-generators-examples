import { t, type UnwrapSchema } from 'elysia'

export const DashboardsModel = {
  dashboardsListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  dashboardsGetParams: t.Object({ dashboardId: t.String() }),
  dashboardsUpdateParams: t.Object({ dashboardId: t.String() }),
  dashboardsDeleteParams: t.Object({ dashboardId: t.String() }),
} as const

export type DashboardsModel = {
  [k in keyof typeof DashboardsModel]: UnwrapSchema<(typeof DashboardsModel)[k]>
}
