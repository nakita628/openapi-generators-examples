import { t, type UnwrapSchema } from 'elysia'

export const ActionListopenidconnectprovidersModel = {
  GET_ListOpenIDConnectProvidersQuery: t.Object({
    Action: t.Literal('ListOpenIDConnectProviders'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListOpenIDConnectProvidersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListOpenIDConnectProvidersQuery: t.Object({
    Action: t.Literal('ListOpenIDConnectProviders'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListOpenIDConnectProvidersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListopenidconnectprovidersModel = {
  [k in keyof typeof ActionListopenidconnectprovidersModel]: UnwrapSchema<
    (typeof ActionListopenidconnectprovidersModel)[k]
  >
}
