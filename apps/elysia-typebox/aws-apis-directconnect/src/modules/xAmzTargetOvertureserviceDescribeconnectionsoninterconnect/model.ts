import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetOvertureserviceDescribeconnectionsoninterconnectModel = {
  DescribeConnectionsOnInterconnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('OvertureService.DescribeConnectionsOnInterconnect'),
  }),
} as const

export type XAmzTargetOvertureserviceDescribeconnectionsoninterconnectModel = {
  [k in keyof typeof XAmzTargetOvertureserviceDescribeconnectionsoninterconnectModel]: UnwrapSchema<
    (typeof XAmzTargetOvertureserviceDescribeconnectionsoninterconnectModel)[k]
  >
}
