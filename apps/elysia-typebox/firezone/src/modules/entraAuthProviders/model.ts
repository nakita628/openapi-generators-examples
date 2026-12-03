import { t, type UnwrapSchema } from 'elysia'

export const EntraAuthProvidersModel = {
  PortalAPIEntraAuthProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPIEntraAuthProviderControllerShowParams: t.Object({ id: t.String() }),
} as const

export type EntraAuthProvidersModel = {
  [k in keyof typeof EntraAuthProvidersModel]: UnwrapSchema<(typeof EntraAuthProvidersModel)[k]>
}
