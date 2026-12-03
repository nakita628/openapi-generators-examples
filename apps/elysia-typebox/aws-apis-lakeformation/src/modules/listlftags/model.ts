import { t, type UnwrapSchema } from 'elysia'

export const ListlftagsModel = {
  ListLFTagsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListLFTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLFTagsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    ResourceShareType: t.Optional(
      t.UnionEnum(['FOREIGN', 'ALL'], {
        description:
          'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The maximum number of results to return.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description: 'A continuation token, if this is not the first call to retrieve this list.',
      }),
    ),
  }),
} as const

export type ListlftagsModel = {
  [k in keyof typeof ListlftagsModel]: UnwrapSchema<(typeof ListlftagsModel)[k]>
}
