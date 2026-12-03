import { t, type UnwrapSchema } from 'elysia'

export const InsighteventsModel = {
  GetInsightEventsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetInsightEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetInsightEventsBody: t.Object({
    InsightId: t.String({
      pattern:
        '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
      description:
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
    }),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'Used to retrieve at most the specified value of events.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
      }),
    ),
  }),
} as const

export type InsighteventsModel = {
  [k in keyof typeof InsighteventsModel]: UnwrapSchema<(typeof InsighteventsModel)[k]>
}
