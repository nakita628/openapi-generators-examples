import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceProvisionproductModel = {
  ProvisionProductHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWS242ServiceCatalogService.ProvisionProduct'),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceProvisionproductModel = {
  [k in keyof typeof XAmzTargetAws242servicecatalogserviceProvisionproductModel]: UnwrapSchema<
    (typeof XAmzTargetAws242servicecatalogserviceProvisionproductModel)[k]
  >
}
