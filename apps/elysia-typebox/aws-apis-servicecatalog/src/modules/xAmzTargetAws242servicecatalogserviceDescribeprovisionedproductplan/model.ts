import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceDescribeprovisionedproductplanModel = {
  DescribeProvisionedProductPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWS242ServiceCatalogService.DescribeProvisionedProductPlan'),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceDescribeprovisionedproductplanModel = {
  [
    k in keyof typeof XAmzTargetAws242servicecatalogserviceDescribeprovisionedproductplanModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAws242servicecatalogserviceDescribeprovisionedproductplanModel)[k]
  >
}
