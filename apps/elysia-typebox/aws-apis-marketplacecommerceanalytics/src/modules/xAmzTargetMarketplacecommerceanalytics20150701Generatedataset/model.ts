import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMarketplacecommerceanalytics20150701GeneratedatasetModel = {
  GenerateDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MarketplaceCommerceAnalytics20150701.GenerateDataSet'),
  }),
} as const

export type XAmzTargetMarketplacecommerceanalytics20150701GeneratedatasetModel = {
  [
    k in keyof typeof XAmzTargetMarketplacecommerceanalytics20150701GeneratedatasetModel
  ]: UnwrapSchema<(typeof XAmzTargetMarketplacecommerceanalytics20150701GeneratedatasetModel)[k]>
}
