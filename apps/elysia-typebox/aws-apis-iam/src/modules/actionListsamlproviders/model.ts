import { t, type UnwrapSchema } from 'elysia'

export const ActionListsamlprovidersModel = {
  GET_ListSAMLProvidersQuery: t.Object({
    Action: t.Literal('ListSAMLProviders'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListSAMLProvidersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListSAMLProvidersQuery: t.Object({
    Action: t.Literal('ListSAMLProviders'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListSAMLProvidersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListsamlprovidersModel = {
  [k in keyof typeof ActionListsamlprovidersModel]: UnwrapSchema<
    (typeof ActionListsamlprovidersModel)[k]
  >
}
