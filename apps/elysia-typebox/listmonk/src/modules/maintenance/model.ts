import { t, type UnwrapSchema } from 'elysia'

export const MaintenanceModel = {
  deleteGCSubscribersParams: t.Object({ type: t.String() }),
  deleteGCSubscribersResponse200: t.Object({
    data: t.Optional(t.Object({ count: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
  }),
  deleteCampaignAnalyticsByTypeParams: t.Object({ type: t.String() }),
  deleteCampaignAnalyticsByTypeBody: t.Object({ before_date: t.Optional(t.Date()) }),
  deleteCampaignAnalyticsByTypeResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  deleteUnconfirmedSubscriptionsBody: t.Object({ before_date: t.Optional(t.Date()) }),
  deleteUnconfirmedSubscriptionsResponse200: t.Object({
    data: t.Optional(t.Object({ count: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
  }),
} as const

export type MaintenanceModel = {
  [k in keyof typeof MaintenanceModel]: UnwrapSchema<(typeof MaintenanceModel)[k]>
}
