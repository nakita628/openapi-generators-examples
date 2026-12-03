import { t, type UnwrapSchema } from 'elysia'

export const OktaAuthProvidersModel = {
  PortalAPIOktaAuthProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPIOktaAuthProviderControllerShowParams: t.Object({ id: t.String() }),
} as const

export type OktaAuthProvidersModel = {
  [k in keyof typeof OktaAuthProvidersModel]: UnwrapSchema<(typeof OktaAuthProvidersModel)[k]>
}
