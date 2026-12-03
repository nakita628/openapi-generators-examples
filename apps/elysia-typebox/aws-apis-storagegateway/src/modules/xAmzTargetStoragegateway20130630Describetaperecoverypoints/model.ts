import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStoragegateway20130630DescribetaperecoverypointsModel = {
  DescribeTapeRecoveryPointsQuery: t.Object({
    Limit: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeTapeRecoveryPointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StorageGateway_20130630.DescribeTapeRecoveryPoints'),
  }),
} as const

export type XAmzTargetStoragegateway20130630DescribetaperecoverypointsModel = {
  [k in keyof typeof XAmzTargetStoragegateway20130630DescribetaperecoverypointsModel]: UnwrapSchema<
    (typeof XAmzTargetStoragegateway20130630DescribetaperecoverypointsModel)[k]
  >
}
