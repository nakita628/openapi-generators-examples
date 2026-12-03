import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsiesnowballjobmanagementserviceListserviceversionsModel = {
  ListServiceVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSIESnowballJobManagementService.ListServiceVersions'),
  }),
} as const

export type XAmzTargetAwsiesnowballjobmanagementserviceListserviceversionsModel = {
  [
    k in keyof typeof XAmzTargetAwsiesnowballjobmanagementserviceListserviceversionsModel
  ]: UnwrapSchema<(typeof XAmzTargetAwsiesnowballjobmanagementserviceListserviceversionsModel)[k]>
}
