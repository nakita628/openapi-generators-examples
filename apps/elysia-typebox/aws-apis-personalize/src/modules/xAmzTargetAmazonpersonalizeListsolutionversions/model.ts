import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeListsolutionversionsModel = {
  ListSolutionVersionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListSolutionVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.ListSolutionVersions'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeListsolutionversionsModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeListsolutionversionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeListsolutionversionsModel)[k]
  >
}
