import { t, type UnwrapSchema } from 'elysia'
import {
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  ListInsightsAnyStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsOngoingStatusFilterSchema,
  ResourceCollectionSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../../components/schemas'

export const InsightsModel = {
  DescribeInsightParams: t.Object({
    Id: t.String({ pattern: '^[\\w-]*$', minLength: 1, maxLength: 100 }),
  }),
  DescribeInsightQuery: t.Object({
    AccountId: t.Optional(t.String({ pattern: '^\\d{12}$', minLength: 12, maxLength: 12 })),
  }),
  DescribeInsightHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteInsightParams: t.Object({
    Id: t.String({ pattern: '^[\\w-]*$', minLength: 1, maxLength: 100 }),
  }),
  DeleteInsightHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInsightsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInsightsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInsightsBody: t.Object({
    StatusFilter: t.Object(
      {
        Ongoing: t.Optional(t.Intersect([ListInsightsOngoingStatusFilterSchema, t.Unknown()])),
        Closed: t.Optional(t.Intersect([ListInsightsClosedStatusFilterSchema, t.Unknown()])),
        Any: t.Optional(t.Intersect([ListInsightsAnyStatusFilterSchema, t.Unknown()])),
      },
      {
        description:
          ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
      },
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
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
  SearchInsightsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchInsightsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchInsightsBody: t.Object({
    StartTimeRange: t.Object(
      {
        FromTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        ToTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
      },
      {
        description:
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
      },
    ),
    Filters: t.Optional(
      t.Object(
        {
          Severities: t.Optional(t.Intersect([InsightSeveritiesSchema, t.Unknown()])),
          Statuses: t.Optional(t.Intersect([InsightStatusesSchema, t.Unknown()])),
          ResourceCollection: t.Optional(ResourceCollectionSchema),
          ServiceCollection: t.Optional(t.Intersect([ServiceCollectionSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
        },
      ),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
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
    Type: t.UnionEnum(['REACTIVE', 'PROACTIVE'], {
      description:
        ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      default: undefined,
    }),
  }),
} as const

export type InsightsModel = {
  [k in keyof typeof InsightsModel]: UnwrapSchema<(typeof InsightsModel)[k]>
}
