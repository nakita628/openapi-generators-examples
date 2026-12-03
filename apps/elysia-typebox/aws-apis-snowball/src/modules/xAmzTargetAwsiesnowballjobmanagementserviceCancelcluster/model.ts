import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsiesnowballjobmanagementserviceCancelclusterModel = {
  CancelClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSIESnowballJobManagementService.CancelCluster'),
  }),
} as const

export type XAmzTargetAwsiesnowballjobmanagementserviceCancelclusterModel = {
  [k in keyof typeof XAmzTargetAwsiesnowballjobmanagementserviceCancelclusterModel]: UnwrapSchema<
    (typeof XAmzTargetAwsiesnowballjobmanagementserviceCancelclusterModel)[k]
  >
}
