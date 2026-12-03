import { t, type UnwrapSchema } from 'elysia'

export const ListresponseplansModel = {
  ListResponsePlansQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListResponsePlansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListResponsePlansBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of response plans per page.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2000,
        description: 'The pagination token to continue to the next page of results.',
      }),
    ),
  }),
} as const

export type ListresponseplansModel = {
  [k in keyof typeof ListresponseplansModel]: UnwrapSchema<(typeof ListresponseplansModel)[k]>
}
