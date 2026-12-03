import { t, type UnwrapSchema } from 'elysia'

export const WorkloadssummariesModel = {
  ListWorkloadsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListWorkloadsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWorkloadsBody: t.Object({
    WorkloadNamePrefix: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'An optional string added to the beginning of each workload name returned in the results.',
      }),
    ),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return for this request.',
      }),
    ),
  }),
} as const

export type WorkloadssummariesModel = {
  [k in keyof typeof WorkloadssummariesModel]: UnwrapSchema<(typeof WorkloadssummariesModel)[k]>
}
