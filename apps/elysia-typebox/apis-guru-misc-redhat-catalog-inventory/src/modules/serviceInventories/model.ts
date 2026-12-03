import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ServiceInventoriesModel = {
  listServiceInventoriesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  showServiceInventoryParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  tagServiceInventoryParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  tagServiceInventoryBody: t.Array(TagSchema),
  tagServiceInventoryResponse201: t.Array(TagSchema),
  listServiceInventoryTagsParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  listServiceInventoryTagsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  untagServiceInventoryParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  untagServiceInventoryBody: t.Array(TagSchema),
} as const

export type ServiceInventoriesModel = {
  [k in keyof typeof ServiceInventoriesModel]: UnwrapSchema<(typeof ServiceInventoriesModel)[k]>
}
