import { t, type UnwrapSchema } from 'elysia'
import {
  DescribeJobsRequestFiltersJobIDsSchema,
  ISO8601DatetimeStringSchema,
} from '../../components/schemas'

export const DescribejobsModel = {
  DescribeJobsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeJobsBody: t.Object({
    filters: t.Optional(
      t.Object(
        {
          fromDate: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
          jobIDs: t.Optional(t.Intersect([DescribeJobsRequestFiltersJobIDsSchema, t.Unknown()])),
          toDate: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
        },
        { description: 'Request to describe Job log filters.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Request to describe job log items by max results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'Request to describe job log items by next token.',
      }),
    ),
  }),
} as const

export type DescribejobsModel = {
  [k in keyof typeof DescribejobsModel]: UnwrapSchema<(typeof DescribejobsModel)[k]>
}
