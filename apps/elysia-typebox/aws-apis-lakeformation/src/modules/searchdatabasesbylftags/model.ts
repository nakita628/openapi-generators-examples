import { t, type UnwrapSchema } from 'elysia'
import { LFTagSchema } from '../../components/schemas'

export const SearchdatabasesbylftagsModel = {
  SearchDatabasesByLFTagsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchDatabasesByLFTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchDatabasesByLFTagsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        description: 'A continuation token, if this is not the first call to retrieve this list.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return.',
      }),
    ),
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    Expression: t.Array(LFTagSchema, {
      description:
        'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
    }),
  }),
} as const

export type SearchdatabasesbylftagsModel = {
  [k in keyof typeof SearchdatabasesbylftagsModel]: UnwrapSchema<
    (typeof SearchdatabasesbylftagsModel)[k]
  >
}
