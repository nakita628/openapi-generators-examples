import { t, type UnwrapSchema } from 'elysia'

export const ActorsModel = {
  PortalAPIExternalIdentityControllerIndexParams: t.Object({ actor_id: t.String() }),
  PortalAPIExternalIdentityControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPIActorControllerShowParams: t.Object({ actor_id: t.String() }),
  PortalAPIActorControllerUpdateParams: t.Object({ actor_id: t.String() }),
  PortalAPIActorControllerDeleteParams: t.Object({ actor_id: t.String() }),
  PortalAPIActorControllerUpdate2Params: t.Object({ actor_id: t.String() }),
  PortalAPIClientTokenControllerIndexParams: t.Object({ actor_id: t.String() }),
  PortalAPIClientTokenControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPIClientTokenControllerCreateParams: t.Object({ actor_id: t.String() }),
  PortalAPIClientTokenControllerDeleteAllParams: t.Object({ actor_id: t.String() }),
  PortalAPIClientTokenControllerShowParams: t.Object({ actor_id: t.String(), id: t.String() }),
  PortalAPIClientTokenControllerDeleteParams: t.Object({ actor_id: t.String(), id: t.String() }),
  PortalAPIExternalIdentityControllerShowParams: t.Object({ actor_id: t.String(), id: t.String() }),
  PortalAPIExternalIdentityControllerDeleteParams: t.Object({
    actor_id: t.String(),
    id: t.String(),
  }),
  PortalAPIActorControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
    email: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
} as const

export type ActorsModel = { [k in keyof typeof ActorsModel]: UnwrapSchema<(typeof ActorsModel)[k]> }
