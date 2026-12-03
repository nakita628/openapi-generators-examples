import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonforecastListforecastsModel = {
  ListForecastsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListForecastsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonForecast.ListForecasts'),
  }),
} as const

export type XAmzTargetAmazonforecastListforecastsModel = {
  [k in keyof typeof XAmzTargetAmazonforecastListforecastsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonforecastListforecastsModel)[k]
  >
}
