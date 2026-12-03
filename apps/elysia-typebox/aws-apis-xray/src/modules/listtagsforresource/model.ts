import { t, type UnwrapSchema } from 'elysia'

export const ListtagsforresourceModel = {
  ListTagsForResourceQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceBody: t.Object({
    ResourceARN: t.String({
      minLength: 1,
      maxLength: 1011,
      description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
    }),
    NextToken: t.Optional(
      t.String({
        description:
          'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
      }),
    ),
  }),
} as const

export type ListtagsforresourceModel = {
  [k in keyof typeof ListtagsforresourceModel]: UnwrapSchema<(typeof ListtagsforresourceModel)[k]>
}
