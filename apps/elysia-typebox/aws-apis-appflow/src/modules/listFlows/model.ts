import { t, type UnwrapSchema } from 'elysia'

export const ListFlowsModel = {
  ListFlowsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListFlowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFlowsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          ' Specifies the maximum number of items that should be returned in the result set. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '\\S+',
        maxLength: 2048,
        description: ' The pagination token for next page of data. ',
      }),
    ),
  }),
} as const

export type ListFlowsModel = {
  [k in keyof typeof ListFlowsModel]: UnwrapSchema<(typeof ListFlowsModel)[k]>
}
