import { t, type UnwrapSchema } from 'elysia'
import { SearchJobsFilterSchema } from '../../components/schemas'

export const JobsModel = {
  SearchJobsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  SearchJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchJobsBody: t.Object({
    filters: t.Array(SearchJobsFilterSchema, {
      minItems: 0,
      maxItems: 10,
      description: 'The filter values to use when searching for a job.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return in the response.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
      }),
    ),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
