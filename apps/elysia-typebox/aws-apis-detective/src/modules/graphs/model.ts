import { t, type UnwrapSchema } from 'elysia'

export const GraphsModel = {
  ListGraphsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListGraphsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListGraphsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        description:
          'The maximum number of graphs to return at a time. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      }),
    ),
  }),
} as const

export type GraphsModel = { [k in keyof typeof GraphsModel]: UnwrapSchema<(typeof GraphsModel)[k]> }
