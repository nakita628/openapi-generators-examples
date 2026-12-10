import { t, type UnwrapSchema } from 'elysia'

export const ServiceInstancesModel = {
  listServiceInstancesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  showServiceInstanceParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type ServiceInstancesModel = {
  [k in keyof typeof ServiceInstancesModel]: UnwrapSchema<(typeof ServiceInstancesModel)[k]>
}
