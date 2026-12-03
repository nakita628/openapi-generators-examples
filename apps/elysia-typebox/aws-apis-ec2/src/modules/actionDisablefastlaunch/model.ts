import { t, type UnwrapSchema } from 'elysia'

export const ActionDisablefastlaunchModel = {
  GET_DisableFastLaunchQuery: t.Object({
    ImageId: t.String(),
    Force: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableFastLaunch'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableFastLaunchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableFastLaunchQuery: t.Object({
    Action: t.Literal('DisableFastLaunch'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableFastLaunchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisablefastlaunchModel = {
  [k in keyof typeof ActionDisablefastlaunchModel]: UnwrapSchema<
    (typeof ActionDisablefastlaunchModel)[k]
  >
}
