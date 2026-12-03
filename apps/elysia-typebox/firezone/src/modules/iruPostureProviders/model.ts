import { t, type UnwrapSchema } from 'elysia'

export const IruPostureProvidersModel = {
  PortalAPIIruPostureProviderControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIIruPostureProviderControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPIIruPostureProviderControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPIIruPostureProviderControllerUpdate2Params: t.Object({ id: t.String() }),
  PortalAPIIruPostureProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
} as const

export type IruPostureProvidersModel = {
  [k in keyof typeof IruPostureProvidersModel]: UnwrapSchema<(typeof IruPostureProvidersModel)[k]>
}
