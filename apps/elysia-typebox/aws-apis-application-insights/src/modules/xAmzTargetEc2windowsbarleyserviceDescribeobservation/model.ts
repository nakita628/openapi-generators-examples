import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceDescribeobservationModel = {
  DescribeObservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.DescribeObservation'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceDescribeobservationModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceDescribeobservationModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceDescribeobservationModel)[k]
  >
}
