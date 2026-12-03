import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTransferserviceDescribeserverModel = {
  DescribeServerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TransferService.DescribeServer'),
  }),
} as const

export type XAmzTargetTransferserviceDescribeserverModel = {
  [k in keyof typeof XAmzTargetTransferserviceDescribeserverModel]: UnwrapSchema<
    (typeof XAmzTargetTransferserviceDescribeserverModel)[k]
  >
}
