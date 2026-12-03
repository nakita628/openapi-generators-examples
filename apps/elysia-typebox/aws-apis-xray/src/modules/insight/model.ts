import { t, type UnwrapSchema } from 'elysia'

export const InsightModel = {
  GetInsightHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetInsightBody: t.Object({
    InsightId: t.String({
      pattern:
        '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
      description:
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
    }),
  }),
} as const

export type InsightModel = {
  [k in keyof typeof InsightModel]: UnwrapSchema<(typeof InsightModel)[k]>
}
