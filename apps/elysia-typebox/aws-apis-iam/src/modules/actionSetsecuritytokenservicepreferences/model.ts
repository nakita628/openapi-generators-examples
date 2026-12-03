import { t, type UnwrapSchema } from 'elysia'

export const ActionSetsecuritytokenservicepreferencesModel = {
  GET_SetSecurityTokenServicePreferencesQuery: t.Object({
    GlobalEndpointTokenVersion: t.UnionEnum(['v1Token', 'v2Token'], { default: undefined }),
    Action: t.Literal('SetSecurityTokenServicePreferences'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_SetSecurityTokenServicePreferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetSecurityTokenServicePreferencesQuery: t.Object({
    Action: t.Literal('SetSecurityTokenServicePreferences'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_SetSecurityTokenServicePreferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetsecuritytokenservicepreferencesModel = {
  [k in keyof typeof ActionSetsecuritytokenservicepreferencesModel]: UnwrapSchema<
    (typeof ActionSetsecuritytokenservicepreferencesModel)[k]
  >
}
