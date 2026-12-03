import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ServiceOfferingsModel = {
  listServiceOfferingsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  showServiceOfferingParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  appliedInventoriesTagsForServiceOfferingParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  appliedInventoriesTagsForServiceOfferingResponse200: t.Array(TagSchema),
  orderServiceOfferingParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  orderServiceOfferingResponse200: t.Object({ task_id: t.Optional(t.String()) }),
  listServiceOfferingServiceInstancesParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listServiceOfferingServiceInstancesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  listServiceOfferingServiceOfferingNodesParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listServiceOfferingServiceOfferingNodesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  listServiceOfferingServicePlansParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listServiceOfferingServicePlansQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
} as const

export type ServiceOfferingsModel = {
  [k in keyof typeof ServiceOfferingsModel]: UnwrapSchema<(typeof ServiceOfferingsModel)[k]>
}
