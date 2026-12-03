import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeinstanceattributeModel = {
  GET_DescribeInstanceAttributeQuery: t.Object({
    Attribute: t.UnionEnum(
      [
        'instanceType',
        'kernel',
        'ramdisk',
        'userData',
        'disableApiTermination',
        'instanceInitiatedShutdownBehavior',
        'rootDeviceName',
        'blockDeviceMapping',
        'productCodes',
        'sourceDestCheck',
        'groupSet',
        'ebsOptimized',
        'sriovNetSupport',
        'enaSupport',
        'enclaveOptions',
        'disableApiStop',
      ],
      { default: undefined },
    ),
    DryRun: t.Optional(t.Boolean()),
    InstanceId: t.String(),
    Action: t.Literal('DescribeInstanceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeInstanceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstanceAttributeQuery: t.Object({
    Action: t.Literal('DescribeInstanceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeInstanceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstanceattributeModel = {
  [k in keyof typeof ActionDescribeinstanceattributeModel]: UnwrapSchema<
    (typeof ActionDescribeinstanceattributeModel)[k]
  >
}
