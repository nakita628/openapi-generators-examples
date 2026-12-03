import { t, type UnwrapSchema } from 'elysia'

export const InternalModel = {
  GetFindingsReportAccountSummaryQuery: t.Object({
    dailyReportsOnly: t.Optional(t.Boolean()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 })),
  }),
  GetFindingsReportAccountSummaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRecommendationsParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  GetRecommendationsQuery: t.Object({
    endTime: t.Date(),
    locale: t.Optional(
      t.String({
        description:
          'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
      }),
    ),
    startTime: t.Date(),
  }),
  GetRecommendationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFindingsReportsParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  ListFindingsReportsQuery: t.Object({
    dailyReportsOnly: t.Optional(t.Boolean()),
    endTime: t.Date(),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 })),
    startTime: t.Date(),
  }),
  ListFindingsReportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SubmitFeedbackParams: t.Object({
    anomalyInstanceId: t.String({
      pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
    }),
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  SubmitFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SubmitFeedbackBody: t.Object({
    comment: t.Optional(t.String({ description: 'Optional feedback about this anomaly.' })),
    type: t.UnionEnum(['Positive', 'Negative'], {
      description:
        ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
      default: undefined,
    }),
  }),
} as const

export type InternalModel = {
  [k in keyof typeof InternalModel]: UnwrapSchema<(typeof InternalModel)[k]>
}
