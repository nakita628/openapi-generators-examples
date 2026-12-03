import { t, type UnwrapSchema } from 'elysia'
import { InsightStateSchema } from '../../components/schemas'

export const InsightsummariesModel = {
  GetInsightSummariesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetInsightSummariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetInsightSummariesBody: t.Object({
    States: t.Optional(
      t.Array(InsightStateSchema, {
        minItems: 0,
        maxItems: 1,
        description: 'The list of insight states. ',
      }),
    ),
    GroupARN: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 400,
        description:
          "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
      }),
    ),
    GroupName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32,
        description: "The name of the group. Required if the GroupARN isn't provided.",
      }),
    ),
    StartTime: t.Date({
      description:
        "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
    }),
    EndTime: t.Date({
      description:
        "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
    }),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to display.',
      }),
    ),
    NextToken: t.Optional(
      t.String({ minLength: 1, maxLength: 2000, description: 'Pagination token.' }),
    ),
  }),
} as const

export type InsightsummariesModel = {
  [k in keyof typeof InsightsummariesModel]: UnwrapSchema<(typeof InsightsummariesModel)[k]>
}
