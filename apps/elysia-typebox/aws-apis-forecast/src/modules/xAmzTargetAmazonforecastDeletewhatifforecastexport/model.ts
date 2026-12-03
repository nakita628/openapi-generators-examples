import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonforecastDeletewhatifforecastexportModel = {
  DeleteWhatIfForecastExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonForecast.DeleteWhatIfForecastExport'),
  }),
} as const

export type XAmzTargetAmazonforecastDeletewhatifforecastexportModel = {
  [k in keyof typeof XAmzTargetAmazonforecastDeletewhatifforecastexportModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonforecastDeletewhatifforecastexportModel)[k]
  >
}
