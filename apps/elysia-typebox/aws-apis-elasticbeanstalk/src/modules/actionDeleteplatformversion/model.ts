import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteplatformversionModel = {
  GET_DeletePlatformVersionQuery: t.Object({
    PlatformArn: t.Optional(t.String()),
    Action: t.Literal('DeletePlatformVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeletePlatformVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeletePlatformVersionQuery: t.Object({
    Action: t.Literal('DeletePlatformVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeletePlatformVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteplatformversionModel = {
  [k in keyof typeof ActionDeleteplatformversionModel]: UnwrapSchema<
    (typeof ActionDeleteplatformversionModel)[k]
  >
}
