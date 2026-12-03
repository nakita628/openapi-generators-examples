import { t, type UnwrapSchema } from 'elysia'

export const ActionResetfpgaimageattributeModel = {
  GET_ResetFpgaImageAttributeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    FpgaImageId: t.String(),
    Attribute: t.Optional(t.Literal('loadPermission')),
    Action: t.Literal('ResetFpgaImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ResetFpgaImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetFpgaImageAttributeQuery: t.Object({
    Action: t.Literal('ResetFpgaImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ResetFpgaImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetfpgaimageattributeModel = {
  [k in keyof typeof ActionResetfpgaimageattributeModel]: UnwrapSchema<
    (typeof ActionResetfpgaimageattributeModel)[k]
  >
}
