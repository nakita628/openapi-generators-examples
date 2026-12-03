import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableimagedeprecationModel = {
  GET_DisableImageDeprecationQuery: t.Object({
    ImageId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableImageDeprecation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableImageDeprecationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableImageDeprecationQuery: t.Object({
    Action: t.Literal('DisableImageDeprecation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableImageDeprecationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableimagedeprecationModel = {
  [k in keyof typeof ActionDisableimagedeprecationModel]: UnwrapSchema<
    (typeof ActionDisableimagedeprecationModel)[k]
  >
}
