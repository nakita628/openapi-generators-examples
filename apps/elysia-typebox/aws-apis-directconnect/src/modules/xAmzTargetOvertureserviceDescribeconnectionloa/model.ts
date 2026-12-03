import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetOvertureserviceDescribeconnectionloaModel = {
  DescribeConnectionLoaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('OvertureService.DescribeConnectionLoa'),
  }),
} as const

export type XAmzTargetOvertureserviceDescribeconnectionloaModel = {
  [k in keyof typeof XAmzTargetOvertureserviceDescribeconnectionloaModel]: UnwrapSchema<
    (typeof XAmzTargetOvertureserviceDescribeconnectionloaModel)[k]
  >
}
