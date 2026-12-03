import { t, type UnwrapSchema } from 'elysia'

export const ActionResetimageattributeModel = {
  GET_ResetImageAttributeQuery: t.Object({
    Attribute: t.Literal('launchPermission'),
    ImageId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ResetImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ResetImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetImageAttributeQuery: t.Object({
    Action: t.Literal('ResetImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ResetImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetimageattributeModel = {
  [k in keyof typeof ActionResetimageattributeModel]: UnwrapSchema<
    (typeof ActionResetimageattributeModel)[k]
  >
}
