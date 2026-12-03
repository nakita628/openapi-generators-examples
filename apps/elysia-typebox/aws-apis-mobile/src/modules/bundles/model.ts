import { t, type UnwrapSchema } from 'elysia'

export const BundlesModel = {
  DescribeBundleParams: t.Object({
    bundleId: t.String({ description: ' Unique bundle identifier. ' }),
  }),
  DescribeBundleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ExportBundleParams: t.Object({
    bundleId: t.String({ description: ' Unique bundle identifier. ' }),
  }),
  ExportBundleQuery: t.Object({
    projectId: t.Optional(t.String({ description: ' Unique project identifier. ' })),
    platform: t.Optional(
      t.UnionEnum(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT'], {
        description: ' Developer desktop or target mobile app or website platform. ',
        default: undefined,
      }),
    ),
  }),
  ExportBundleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBundlesQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: ' Maximum number of records to list in a single response. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
      }),
    ),
  }),
  ListBundlesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type BundlesModel = {
  [k in keyof typeof BundlesModel]: UnwrapSchema<(typeof BundlesModel)[k]>
}
