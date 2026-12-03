import { t, type UnwrapSchema } from 'elysia'

export const SamplingstatisticsummariesModel = {
  GetSamplingStatisticSummariesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetSamplingStatisticSummariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSamplingStatisticSummariesBody: t.Object({
    NextToken: t.Optional(t.String({ description: 'Pagination token.' })),
  }),
} as const

export type SamplingstatisticsummariesModel = {
  [k in keyof typeof SamplingstatisticsummariesModel]: UnwrapSchema<
    (typeof SamplingstatisticsummariesModel)[k]
  >
}
