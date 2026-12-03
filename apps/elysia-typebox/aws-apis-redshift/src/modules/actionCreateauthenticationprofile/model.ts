import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateauthenticationprofileModel = {
  GET_CreateAuthenticationProfileQuery: t.Object({
    AuthenticationProfileName: t.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
    AuthenticationProfileContent: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('CreateAuthenticationProfile'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateAuthenticationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateAuthenticationProfileQuery: t.Object({
    Action: t.Literal('CreateAuthenticationProfile'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateAuthenticationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateauthenticationprofileModel = {
  [k in keyof typeof ActionCreateauthenticationprofileModel]: UnwrapSchema<
    (typeof ActionCreateauthenticationprofileModel)[k]
  >
}
