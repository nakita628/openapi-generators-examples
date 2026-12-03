import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteplatformapplicationModel = {
  GET_DeletePlatformApplicationQuery: t.Object({
    PlatformApplicationArn: t.String(),
    Action: t.Literal('DeletePlatformApplication'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_DeletePlatformApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeletePlatformApplicationQuery: t.Object({
    Action: t.Literal('DeletePlatformApplication'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_DeletePlatformApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteplatformapplicationModel = {
  [k in keyof typeof ActionDeleteplatformapplicationModel]: UnwrapSchema<
    (typeof ActionDeleteplatformapplicationModel)[k]
  >
}
