import { t, type UnwrapSchema } from 'elysia'

export const CatalogModel = {
  GetCatalogItemParams: t.Object({
    CatalogItemId: t.String({ pattern: 'OR-[A-Z0-9]{7}', minLength: 1, maxLength: 10 }),
  }),
  GetCatalogItemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCatalogItemsQuery: t.Object({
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
    ItemClassFilter: t.Optional(t.Array(t.UnionEnum(['RACK', 'SERVER'], { default: undefined }))),
    SupportedStorageFilter: t.Optional(t.Array(t.UnionEnum(['EBS', 'S3'], { default: undefined }))),
    EC2FamilyFilter: t.Optional(
      t.Array(t.String({ pattern: '[a-z0-9]+', minLength: 1, maxLength: 10 })),
    ),
  }),
  ListCatalogItemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CatalogModel = {
  [k in keyof typeof CatalogModel]: UnwrapSchema<(typeof CatalogModel)[k]>
}
