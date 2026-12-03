import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribelistenercertificatesModel = {
  GET_DescribeListenerCertificatesQuery: t.Object({
    ListenerArn: t.String(),
    Marker: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ minimum: 1, maximum: 400 })),
    Action: t.Literal('DescribeListenerCertificates'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DescribeListenerCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeListenerCertificatesQuery: t.Object({
    Action: t.Literal('DescribeListenerCertificates'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DescribeListenerCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribelistenercertificatesModel = {
  [k in keyof typeof ActionDescribelistenercertificatesModel]: UnwrapSchema<
    (typeof ActionDescribelistenercertificatesModel)[k]
  >
}
