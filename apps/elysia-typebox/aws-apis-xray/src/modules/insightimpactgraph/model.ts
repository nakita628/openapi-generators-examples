import { t, type UnwrapSchema } from 'elysia'

export const InsightimpactgraphModel = {
  GetInsightImpactGraphHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetInsightImpactGraphBody: t.Object({
    InsightId: t.String({
      pattern:
        '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
      description:
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
    }),
    StartTime: t.Date({
      description:
        "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
    }),
    EndTime: t.Date({
      description:
        "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
    }),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
      }),
    ),
  }),
} as const

export type InsightimpactgraphModel = {
  [k in keyof typeof InsightimpactgraphModel]: UnwrapSchema<(typeof InsightimpactgraphModel)[k]>
}
