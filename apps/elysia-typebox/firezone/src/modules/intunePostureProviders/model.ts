import { t, type UnwrapSchema } from 'elysia'

export const IntunePostureProvidersModel = {
  PortalAPIIntunePostureProviderControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIIntunePostureProviderControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPIIntunePostureProviderControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPIIntunePostureProviderControllerUpdate2Params: t.Object({ id: t.String() }),
  PortalAPIIntunePostureProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
} as const

export type IntunePostureProvidersModel = {
  [k in keyof typeof IntunePostureProvidersModel]: UnwrapSchema<
    (typeof IntunePostureProvidersModel)[k]
  >
}
