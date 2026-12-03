import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAws242servicecatalogserviceDeleteportfolioModel = {
  DeletePortfolioHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWS242ServiceCatalogService.DeletePortfolio'),
  }),
} as const

export type XAmzTargetAws242servicecatalogserviceDeleteportfolioModel = {
  [k in keyof typeof XAmzTargetAws242servicecatalogserviceDeleteportfolioModel]: UnwrapSchema<
    (typeof XAmzTargetAws242servicecatalogserviceDeleteportfolioModel)[k]
  >
}
