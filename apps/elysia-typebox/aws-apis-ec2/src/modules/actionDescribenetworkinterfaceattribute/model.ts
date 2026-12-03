import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribenetworkinterfaceattributeModel = {
  GET_DescribeNetworkInterfaceAttributeQuery: t.Object({
    Attribute: t.Optional(
      t.UnionEnum(['description', 'groupSet', 'sourceDestCheck', 'attachment'], {
        default: undefined,
      }),
    ),
    DryRun: t.Optional(t.Boolean()),
    NetworkInterfaceId: t.String(),
    Action: t.Literal('DescribeNetworkInterfaceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeNetworkInterfaceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeNetworkInterfaceAttributeQuery: t.Object({
    Action: t.Literal('DescribeNetworkInterfaceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeNetworkInterfaceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribenetworkinterfaceattributeModel = {
  [k in keyof typeof ActionDescribenetworkinterfaceattributeModel]: UnwrapSchema<
    (typeof ActionDescribenetworkinterfaceattributeModel)[k]
  >
}
