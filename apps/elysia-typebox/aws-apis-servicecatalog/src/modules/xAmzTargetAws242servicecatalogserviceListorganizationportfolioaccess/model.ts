import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceListorganizationportfolioaccessModel = {
  ListOrganizationPortfolioAccessQuery: t.Object({
    PageSize: t.Optional(t.String()),
    PageToken: t.Optional(t.String()),
  }),
  ListOrganizationPortfolioAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWS242ServiceCatalogService.ListOrganizationPortfolioAccess'),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceListorganizationportfolioaccessModel = {
  [
    k in keyof typeof XAmzTargetAws242servicecatalogserviceListorganizationportfolioaccessModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAws242servicecatalogserviceListorganizationportfolioaccessModel)[k]
  >
}
