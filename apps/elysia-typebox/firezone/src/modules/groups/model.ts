import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  PortalAPIGroupControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
    directory_id: t.Optional(t.String()),
    entity_type: t.Optional(t.String()),
  }),
  PortalAPIMembershipControllerIndexParams: t.Object({ group_id: t.String() }),
  PortalAPIMembershipControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPIMembershipControllerUpdatePutParams: t.Object({ group_id: t.String() }),
  PortalAPIMembershipControllerUpdatePatchParams: t.Object({ group_id: t.String() }),
  PortalAPIGroupControllerShowParams: t.Object({ group_id: t.String() }),
  PortalAPIGroupControllerUpdateParams: t.Object({ group_id: t.String() }),
  PortalAPIGroupControllerDeleteParams: t.Object({ group_id: t.String() }),
  PortalAPIGroupControllerUpdate2Params: t.Object({ group_id: t.String() }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
