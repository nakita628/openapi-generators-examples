import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonforecastListmonitorsModel = {
  ListMonitorsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMonitorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonForecast.ListMonitors'),
  }),
} as const

export type XAmzTargetAmazonforecastListmonitorsModel = {
  [k in keyof typeof XAmzTargetAmazonforecastListmonitorsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonforecastListmonitorsModel)[k]
  >
}
