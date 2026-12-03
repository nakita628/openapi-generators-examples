import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsiesnowballjobmanagementserviceDescribereturnshippinglabelModel = {
  DescribeReturnShippingLabelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSIESnowballJobManagementService.DescribeReturnShippingLabel'),
  }),
} as const

export type XAmzTargetAwsiesnowballjobmanagementserviceDescribereturnshippinglabelModel = {
  [
    k in keyof typeof XAmzTargetAwsiesnowballjobmanagementserviceDescribereturnshippinglabelModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwsiesnowballjobmanagementserviceDescribereturnshippinglabelModel)[k]
  >
}
