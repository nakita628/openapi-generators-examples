import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonforecastListpredictorbacktestexportjobsModel = {
  ListPredictorBacktestExportJobsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPredictorBacktestExportJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonForecast.ListPredictorBacktestExportJobs'),
  }),
} as const

export type XAmzTargetAmazonforecastListpredictorbacktestexportjobsModel = {
  [k in keyof typeof XAmzTargetAmazonforecastListpredictorbacktestexportjobsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonforecastListpredictorbacktestexportjobsModel)[k]
  >
}
