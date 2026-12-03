import { t, type UnwrapSchema } from 'elysia'

export const ActionGetloginprofileModel = {
  GET_GetLoginProfileQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Action: t.Literal('GetLoginProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetLoginProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetLoginProfileQuery: t.Object({
    Action: t.Literal('GetLoginProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetLoginProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetloginprofileModel = {
  [k in keyof typeof ActionGetloginprofileModel]: UnwrapSchema<
    (typeof ActionGetloginprofileModel)[k]
  >
}
