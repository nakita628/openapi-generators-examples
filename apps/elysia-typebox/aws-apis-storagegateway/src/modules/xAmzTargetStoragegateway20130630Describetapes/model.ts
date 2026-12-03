import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStoragegateway20130630DescribetapesModel = {
  DescribeTapesQuery: t.Object({ Limit: t.Optional(t.String()), Marker: t.Optional(t.String()) }),
  DescribeTapesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StorageGateway_20130630.DescribeTapes'),
  }),
} as const

export type XAmzTargetStoragegateway20130630DescribetapesModel = {
  [k in keyof typeof XAmzTargetStoragegateway20130630DescribetapesModel]: UnwrapSchema<
    (typeof XAmzTargetStoragegateway20130630DescribetapesModel)[k]
  >
}
