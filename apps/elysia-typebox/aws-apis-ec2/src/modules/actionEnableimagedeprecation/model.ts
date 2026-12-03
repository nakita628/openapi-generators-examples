import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableimagedeprecationModel = {
  GET_EnableImageDeprecationQuery: t.Object({
    ImageId: t.String(),
    DeprecateAt: t.Date(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('EnableImageDeprecation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableImageDeprecationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableImageDeprecationQuery: t.Object({
    Action: t.Literal('EnableImageDeprecation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableImageDeprecationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableimagedeprecationModel = {
  [k in keyof typeof ActionEnableimagedeprecationModel]: UnwrapSchema<
    (typeof ActionEnableimagedeprecationModel)[k]
  >
}
