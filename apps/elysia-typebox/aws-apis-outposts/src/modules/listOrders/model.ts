import { t, type UnwrapSchema } from 'elysia'

export const ListOrdersModel = {
  ListOrdersQuery: t.Object({
    OutpostIdentifierFilter: t.Optional(
      t.String({
        pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
        minLength: 1,
        maxLength: 180,
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^(\\d+)##(\\S+)$',
        minLength: 1,
        maxLength: 2048,
        description: 'The pagination token.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'The maximum page size.' }),
    ),
  }),
  ListOrdersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ListOrdersModel = {
  [k in keyof typeof ListOrdersModel]: UnwrapSchema<(typeof ListOrdersModel)[k]>
}
