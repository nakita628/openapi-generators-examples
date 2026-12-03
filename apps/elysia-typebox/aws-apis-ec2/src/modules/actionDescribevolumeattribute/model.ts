import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribevolumeattributeModel = {
  GET_DescribeVolumeAttributeQuery: t.Object({
    Attribute: t.UnionEnum(['autoEnableIO', 'productCodes'], { default: undefined }),
    VolumeId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeVolumeAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVolumeAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVolumeAttributeQuery: t.Object({
    Action: t.Literal('DescribeVolumeAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVolumeAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevolumeattributeModel = {
  [k in keyof typeof ActionDescribevolumeattributeModel]: UnwrapSchema<
    (typeof ActionDescribevolumeattributeModel)[k]
  >
}
