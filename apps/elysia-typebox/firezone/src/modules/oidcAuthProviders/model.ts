import { t, type UnwrapSchema } from 'elysia'

export const OidcAuthProvidersModel = {
  PortalAPIOIDCAuthProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPIOIDCAuthProviderControllerShowParams: t.Object({ id: t.String() }),
} as const

export type OidcAuthProvidersModel = {
  [k in keyof typeof OidcAuthProvidersModel]: UnwrapSchema<(typeof OidcAuthProvidersModel)[k]>
}
