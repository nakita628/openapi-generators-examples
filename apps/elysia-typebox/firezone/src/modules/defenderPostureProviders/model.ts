import { t, type UnwrapSchema } from 'elysia'

export const DefenderPostureProvidersModel = {
  PortalAPIDefenderPostureProviderControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIDefenderPostureProviderControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPIDefenderPostureProviderControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPIDefenderPostureProviderControllerUpdate2Params: t.Object({ id: t.String() }),
  PortalAPIDefenderPostureProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
} as const

export type DefenderPostureProvidersModel = {
  [k in keyof typeof DefenderPostureProvidersModel]: UnwrapSchema<
    (typeof DefenderPostureProvidersModel)[k]
  >
}
