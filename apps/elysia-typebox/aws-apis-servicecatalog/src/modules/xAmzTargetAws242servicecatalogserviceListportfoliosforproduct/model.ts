import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceListportfoliosforproductModel = {
  ListPortfoliosForProductQuery: t.Object({
    PageSize: t.Optional(t.String()),
    PageToken: t.Optional(t.String()),
  }),
  ListPortfoliosForProductHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWS242ServiceCatalogService.ListPortfoliosForProduct'),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceListportfoliosforproductModel = {
  [
    k in keyof typeof XAmzTargetAws242servicecatalogserviceListportfoliosforproductModel
  ]: UnwrapSchema<(typeof XAmzTargetAws242servicecatalogserviceListportfoliosforproductModel)[k]>
}
