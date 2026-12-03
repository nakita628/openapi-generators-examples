import { t, type UnwrapSchema } from 'elysia'

export const ListLogAnomaliesModel = {
  ListAnomalousLogGroupsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAnomalousLogGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnomalousLogGroupsBody: t.Object({
    InsightId: t.String({
      pattern: '^[\\w-]*$',
      minLength: 1,
      maxLength: 100,
      description: ' The ID of the insight containing the log groups. ',
    }),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
  }),
} as const

export type ListLogAnomaliesModel = {
  [k in keyof typeof ListLogAnomaliesModel]: UnwrapSchema<(typeof ListLogAnomaliesModel)[k]>
}
