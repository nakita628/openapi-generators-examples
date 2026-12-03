import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTranscribeListcallanalyticscategoriesModel = {
  ListCallAnalyticsCategoriesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCallAnalyticsCategoriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Transcribe.ListCallAnalyticsCategories'),
  }),
} as const

export type XAmzTargetTranscribeListcallanalyticscategoriesModel = {
  [k in keyof typeof XAmzTargetTranscribeListcallanalyticscategoriesModel]: UnwrapSchema<
    (typeof XAmzTargetTranscribeListcallanalyticscategoriesModel)[k]
  >
}
