import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeauthenticationprofilesModel = {
  GET_DescribeAuthenticationProfilesQuery: t.Object({
    AuthenticationProfileName: t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
    ),
    Action: t.Literal('DescribeAuthenticationProfiles'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeAuthenticationProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAuthenticationProfilesQuery: t.Object({
    Action: t.Literal('DescribeAuthenticationProfiles'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeAuthenticationProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeauthenticationprofilesModel = {
  [k in keyof typeof ActionDescribeauthenticationprofilesModel]: UnwrapSchema<
    (typeof ActionDescribeauthenticationprofilesModel)[k]
  >
}
