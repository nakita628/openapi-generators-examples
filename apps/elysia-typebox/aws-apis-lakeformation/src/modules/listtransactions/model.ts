import { t, type UnwrapSchema } from 'elysia'

export const ListtransactionsModel = {
  ListTransactionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTransactionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTransactionsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The catalog for which to list transactions. Defaults to the account ID of the caller.',
      }),
    ),
    StatusFilter: t.Optional(
      t.UnionEnum(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED'], {
        description:
          ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The maximum number of transactions to return in a single call.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        maxLength: 4096,
        description: 'A continuation token if this is not the first call to retrieve transactions.',
      }),
    ),
  }),
} as const

export type ListtransactionsModel = {
  [k in keyof typeof ListtransactionsModel]: UnwrapSchema<(typeof ListtransactionsModel)[k]>
}
