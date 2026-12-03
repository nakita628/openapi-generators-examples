import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonforecastListexplainabilityexportsModel = {
  ListExplainabilityExportsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListExplainabilityExportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonForecast.ListExplainabilityExports'),
  }),
} as const

export type XAmzTargetAmazonforecastListexplainabilityexportsModel = {
  [k in keyof typeof XAmzTargetAmazonforecastListexplainabilityexportsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonforecastListexplainabilityexportsModel)[k]
  >
}
