import { t, type UnwrapSchema } from 'elysia'

export const ResourcesModel = {
  PortalAPIResourceControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
    type: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
    address: t.Optional(t.String()),
    ip_stack: t.Optional(t.String()),
  }),
  PortalAPIResourceControllerShowParams: t.Object({ resource_id: t.String() }),
  PortalAPIResourceControllerUpdateParams: t.Object({ resource_id: t.String() }),
  PortalAPIResourceControllerDeleteParams: t.Object({ resource_id: t.String() }),
  PortalAPIResourceControllerUpdate2Params: t.Object({ resource_id: t.String() }),
  PortalAPIPoolMemberControllerIndexParams: t.Object({ resource_id: t.String() }),
  PortalAPIPoolMemberControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPIPoolMemberControllerUpdatePutParams: t.Object({ resource_id: t.String() }),
  PortalAPIPoolMemberControllerUpdatePatchParams: t.Object({ resource_id: t.String() }),
} as const

export type ResourcesModel = {
  [k in keyof typeof ResourcesModel]: UnwrapSchema<(typeof ResourcesModel)[k]>
}
