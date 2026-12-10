import { t, type UnwrapSchema } from 'elysia'

export const SourcesModel = {
  listSourcesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  showSourceParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  refreshSourceParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  incrementalRefreshSourceParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listSourceServiceInstancesParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listSourceServiceInstancesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  listSourceServiceInventoriesParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listSourceServiceInventoriesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  listSourceServiceOfferingNodesParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listSourceServiceOfferingNodesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  listSourceServiceOfferingsParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listSourceServiceOfferingsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  listSourceServicePlansParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listSourceServicePlansQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  listSourceTasksParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listSourceTasksQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
} as const

export type SourcesModel = {
  [k in keyof typeof SourcesModel]: UnwrapSchema<(typeof SourcesModel)[k]>
}
