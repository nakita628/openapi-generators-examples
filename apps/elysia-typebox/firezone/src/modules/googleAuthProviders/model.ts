import { t, type UnwrapSchema } from 'elysia'

export const GoogleAuthProvidersModel = {
  PortalAPIGoogleAuthProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPIGoogleAuthProviderControllerShowParams: t.Object({ id: t.String() }),
} as const

export type GoogleAuthProvidersModel = {
  [k in keyof typeof GoogleAuthProvidersModel]: UnwrapSchema<(typeof GoogleAuthProvidersModel)[k]>
}
