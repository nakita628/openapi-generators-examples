import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const LicenseAssignmentSchema = t.Object(
  {
    etags: t.Optional(t.String({ description: 'ETag of the resource.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        default: 'licensing#licenseAssignment',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
      }),
    ),
    productName: t.Optional(t.String({ description: 'Display Name of the product.' })),
    selfLink: t.Optional(t.String({ description: 'Link to this page.' })),
    skuId: t.Optional(
      t.String({
        description:
          "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
      }),
    ),
    skuName: t.Optional(t.String({ description: 'Display Name of the sku of the product.' })),
    userId: t.Optional(
      t.String({
        description:
          "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
      }),
    ),
  },
  { description: 'Representation of a license assignment.' },
)

export const LicenseAssignmentInsertSchema = t.Object(
  { userId: t.Optional(t.String({ description: 'Email id of the user' })) },
  { description: 'Representation of a license assignment.' },
)

export const LicenseAssignmentListSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  items: t.Optional(
    t.Array(LicenseAssignmentSchema, {
      description: 'The LicenseAssignments in this page of results.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Identifies the resource as a collection of LicenseAssignments.',
      default: 'licensing#licenseAssignmentList',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
    }),
  ),
})
