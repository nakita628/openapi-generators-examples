import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceListprovisionedproductplansModel = {
  ListProvisionedProductPlansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWS242ServiceCatalogService.ListProvisionedProductPlans'),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceListprovisionedproductplansModel = {
  [
    k in keyof typeof XAmzTargetAws242servicecatalogserviceListprovisionedproductplansModel
  ]: UnwrapSchema<(typeof XAmzTargetAws242servicecatalogserviceListprovisionedproductplansModel)[k]>
}
