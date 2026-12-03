import { t, type UnwrapSchema } from 'elysia'

export const ManagedDataIdentifiersModel = {
  ListManagedDataIdentifiersQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  ListManagedDataIdentifiersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListManagedDataIdentifiersBody: t.Object({
    nextToken: t.Optional(
      t.String({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      }),
    ),
  }),
} as const

export type ManagedDataIdentifiersModel = {
  [k in keyof typeof ManagedDataIdentifiersModel]: UnwrapSchema<
    (typeof ManagedDataIdentifiersModel)[k]
  >
}
