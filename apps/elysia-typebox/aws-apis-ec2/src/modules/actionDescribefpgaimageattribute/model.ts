import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribefpgaimageattributeModel = {
  GET_DescribeFpgaImageAttributeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    FpgaImageId: t.String(),
    Attribute: t.UnionEnum(['description', 'name', 'loadPermission', 'productCodes'], {
      default: undefined,
    }),
    Action: t.Literal('DescribeFpgaImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeFpgaImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeFpgaImageAttributeQuery: t.Object({
    Action: t.Literal('DescribeFpgaImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeFpgaImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribefpgaimageattributeModel = {
  [k in keyof typeof ActionDescribefpgaimageattributeModel]: UnwrapSchema<
    (typeof ActionDescribefpgaimageattributeModel)[k]
  >
}
