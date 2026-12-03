import { t, type UnwrapSchema } from 'elysia'

export const SentinelonePostureProvidersModel = {
  PortalAPISentinelOnePostureProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPISentinelOnePostureProviderControllerShowParams: t.Object({ id: t.String() }),
  PortalAPISentinelOnePostureProviderControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPISentinelOnePostureProviderControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPISentinelOnePostureProviderControllerUpdate2Params: t.Object({ id: t.String() }),
} as const

export type SentinelonePostureProvidersModel = {
  [k in keyof typeof SentinelonePostureProvidersModel]: UnwrapSchema<
    (typeof SentinelonePostureProvidersModel)[k]
  >
}
