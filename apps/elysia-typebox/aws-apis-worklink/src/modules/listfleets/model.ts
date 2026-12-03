import { t, type UnwrapSchema } from 'elysia'

export const ListfleetsModel = {
  ListFleetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFleetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFleetsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '[\\w\\-]+',
        minLength: 1,
        maxLength: 4096,
        description:
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to be included in the next page.',
      }),
    ),
  }),
} as const

export type ListfleetsModel = {
  [k in keyof typeof ListfleetsModel]: UnwrapSchema<(typeof ListfleetsModel)[k]>
}
