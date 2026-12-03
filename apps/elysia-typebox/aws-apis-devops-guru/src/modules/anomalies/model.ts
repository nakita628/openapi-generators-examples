import { t, type UnwrapSchema } from 'elysia'
import { ServiceCollectionSchema, TimestampSchema } from '../../components/schemas'

export const AnomaliesModel = {
  DescribeAnomalyParams: t.Object({
    Id: t.String({ pattern: '^[\\w~.-]*$', minLength: 1, maxLength: 100 }),
  }),
  DescribeAnomalyQuery: t.Object({
    AccountId: t.Optional(t.String({ pattern: '^\\d{12}$', minLength: 12, maxLength: 12 })),
  }),
  DescribeAnomalyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnomaliesForInsightParams: t.Object({
    InsightId: t.String({ pattern: '^[\\w-]*$', minLength: 1, maxLength: 100 }),
  }),
  ListAnomaliesForInsightQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAnomaliesForInsightHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnomaliesForInsightBody: t.Object({
    StartTimeRange: t.Optional(
      t.Object(
        {
          FromTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
          ToTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        },
        {
          description:
            ' A time range used to specify when the behavior of an insight or anomaly started. ',
        },
      ),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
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
    AccountId: t.Optional(
      t.String({
        pattern: '^\\d{12}$',
        minLength: 12,
        maxLength: 12,
        description: 'The ID of the Amazon Web Services account. ',
      }),
    ),
    Filters: t.Optional(
      t.Object(
        { ServiceCollection: t.Optional(ServiceCollectionSchema) },
        { description: ' Specifies one or more service names that are used to list anomalies. ' },
      ),
    ),
  }),
} as const

export type AnomaliesModel = {
  [k in keyof typeof AnomaliesModel]: UnwrapSchema<(typeof AnomaliesModel)[k]>
}
