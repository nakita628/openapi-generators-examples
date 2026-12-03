import { t, type UnwrapSchema } from 'elysia'

export const SophosPostureProvidersModel = {
  PortalAPISophosPostureProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPISophosPostureProviderControllerShowParams: t.Object({ id: t.String() }),
  PortalAPISophosPostureProviderControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPISophosPostureProviderControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPISophosPostureProviderControllerUpdate2Params: t.Object({ id: t.String() }),
} as const

export type SophosPostureProvidersModel = {
  [k in keyof typeof SophosPostureProvidersModel]: UnwrapSchema<
    (typeof SophosPostureProvidersModel)[k]
  >
}
