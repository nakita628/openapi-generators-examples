import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteauthenticationprofileModel = {
  GET_DeleteAuthenticationProfileQuery: t.Object({
    AuthenticationProfileName: t.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
    Action: t.Literal('DeleteAuthenticationProfile'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteAuthenticationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteAuthenticationProfileQuery: t.Object({
    Action: t.Literal('DeleteAuthenticationProfile'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteAuthenticationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteauthenticationprofileModel = {
  [k in keyof typeof ActionDeleteauthenticationprofileModel]: UnwrapSchema<
    (typeof ActionDeleteauthenticationprofileModel)[k]
  >
}
