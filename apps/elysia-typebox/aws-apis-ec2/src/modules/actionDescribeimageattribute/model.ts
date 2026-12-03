import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeimageattributeModel = {
  GET_DescribeImageAttributeQuery: t.Object({
    Attribute: t.UnionEnum(
      [
        'description',
        'kernel',
        'ramdisk',
        'launchPermission',
        'productCodes',
        'blockDeviceMapping',
        'sriovNetSupport',
        'bootMode',
        'tpmSupport',
        'uefiData',
        'lastLaunchedTime',
        'imdsSupport',
      ],
      { default: undefined },
    ),
    ImageId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeImageAttributeQuery: t.Object({
    Action: t.Literal('DescribeImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeimageattributeModel = {
  [k in keyof typeof ActionDescribeimageattributeModel]: UnwrapSchema<
    (typeof ActionDescribeimageattributeModel)[k]
  >
}
