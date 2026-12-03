import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaCreatedatacatalogModel = {
  CreateDataCatalogHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.CreateDataCatalog'),
  }),
} as const

export type XAmzTargetAmazonathenaCreatedatacatalogModel = {
  [k in keyof typeof XAmzTargetAmazonathenaCreatedatacatalogModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaCreatedatacatalogModel)[k]
  >
}
