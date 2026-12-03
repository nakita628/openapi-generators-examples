import { t, type UnwrapSchema } from 'elysia'
import {
  OrderBySchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
} from '../../components/schemas'

export const UsageModel = {
  GetUsageStatisticsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetUsageStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetUsageStatisticsBody: t.Object({
    filterBy: t.Optional(
      t.Array(UsageStatisticsFilterSchema, {
        description:
          'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of items to include in each page of the response.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      }),
    ),
    sortBy: t.Optional(
      t.Object(
        {
          key: t.Optional(t.Intersect([UsageStatisticsSortKeySchema, t.Unknown()])),
          orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        {
          description:
            'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
        },
      ),
    ),
    timeRange: t.Optional(
      t.UnionEnum(['MONTH_TO_DATE', 'PAST_30_DAYS'], {
        description:
          'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
        default: undefined,
      }),
    ),
  }),
  GetUsageTotalsQuery: t.Object({ timeRange: t.Optional(t.String()) }),
  GetUsageTotalsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type UsageModel = { [k in keyof typeof UsageModel]: UnwrapSchema<(typeof UsageModel)[k]> }
