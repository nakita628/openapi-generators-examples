import { t, type UnwrapSchema } from 'elysia'

export const SantaPostureProvidersModel = {
  PortalAPISantaPostureProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPISantaPostureProviderControllerShowParams: t.Object({ id: t.String() }),
  PortalAPISantaPostureProviderControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPISantaPostureProviderControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPISantaPostureProviderControllerUpdate2Params: t.Object({ id: t.String() }),
} as const

export type SantaPostureProvidersModel = {
  [k in keyof typeof SantaPostureProvidersModel]: UnwrapSchema<
    (typeof SantaPostureProvidersModel)[k]
  >
}
