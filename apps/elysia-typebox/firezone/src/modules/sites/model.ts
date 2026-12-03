import { t, type UnwrapSchema } from 'elysia'

export const SitesModel = {
  PortalAPIGatewayControllerShowParams: t.Object({ site_id: t.String(), gateway_id: t.String() }),
  PortalAPIGatewayControllerUpdateParams: t.Object({ site_id: t.String(), gateway_id: t.String() }),
  PortalAPIGatewayControllerDeleteParams: t.Object({ site_id: t.String(), gateway_id: t.String() }),
  PortalAPIGatewayControllerUpdate2Params: t.Object({
    site_id: t.String(),
    gateway_id: t.String(),
  }),
  PortalAPIGatewayTokenControllerDeleteParams: t.Object({ site_id: t.String(), id: t.String() }),
  PortalAPISiteControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPISiteControllerShowParams: t.Object({ site_id: t.String() }),
  PortalAPISiteControllerUpdateParams: t.Object({ site_id: t.String() }),
  PortalAPISiteControllerDeleteParams: t.Object({ site_id: t.String() }),
  PortalAPISiteControllerUpdate2Params: t.Object({ site_id: t.String() }),
  PortalAPIGatewayTokenControllerCreateParams: t.Object({ site_id: t.String() }),
  PortalAPIGatewayTokenControllerDeleteAllParams: t.Object({ site_id: t.String() }),
  PortalAPIGatewayControllerIndexParams: t.Object({ site_id: t.String() }),
  PortalAPIGatewayControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ipv4: t.Optional(t.String()),
    ipv6: t.Optional(t.String()),
  }),
  PortalAPIGatewayControllerCreateParams: t.Object({ site_id: t.String() }),
  PortalAPIGatewayTokenControllerRotateParams: t.Object({
    site_id: t.String(),
    gateway_id: t.String(),
  }),
  PortalAPIGatewayTokenControllerCreateForGatewayParams: t.Object({
    site_id: t.String(),
    gateway_id: t.String(),
  }),
} as const

export type SitesModel = { [k in keyof typeof SitesModel]: UnwrapSchema<(typeof SitesModel)[k]> }
