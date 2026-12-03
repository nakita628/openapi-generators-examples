import { t, type UnwrapSchema } from 'elysia'

export const ClientsModel = {
  PortalAPIClientControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIClientControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPIClientControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPIClientControllerUpdate2Params: t.Object({ id: t.String() }),
  PortalAPIClientControllerVerifyParams: t.Object({ id: t.String() }),
  PortalAPIClientControllerUnverifyParams: t.Object({ id: t.String() }),
  PortalAPIClientControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
    firezone_id: t.Optional(t.String()),
    actor_id: t.Optional(t.String({ format: 'uuid' })),
    online: t.Optional(t.Boolean()),
    last_seen_before: t.Optional(t.Date()),
    last_seen_after: t.Optional(t.Date()),
    client_type: t.Optional(
      t.UnionEnum(['headless', 'gui', 'apple', 'android'], { default: undefined }),
    ),
  }),
} as const

export type ClientsModel = {
  [k in keyof typeof ClientsModel]: UnwrapSchema<(typeof ClientsModel)[k]>
}
