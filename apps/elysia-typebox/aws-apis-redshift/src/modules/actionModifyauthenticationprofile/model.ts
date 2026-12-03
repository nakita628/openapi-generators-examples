import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyauthenticationprofileModel = {
  GET_ModifyAuthenticationProfileQuery: t.Object({
    AuthenticationProfileName: t.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
    AuthenticationProfileContent: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('ModifyAuthenticationProfile'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyAuthenticationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyAuthenticationProfileQuery: t.Object({
    Action: t.Literal('ModifyAuthenticationProfile'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyAuthenticationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyauthenticationprofileModel = {
  [k in keyof typeof ActionModifyauthenticationprofileModel]: UnwrapSchema<
    (typeof ActionModifyauthenticationprofileModel)[k]
  >
}
