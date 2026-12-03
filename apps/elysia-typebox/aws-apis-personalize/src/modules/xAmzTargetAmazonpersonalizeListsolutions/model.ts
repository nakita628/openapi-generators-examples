import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeListsolutionsModel = {
  ListSolutionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListSolutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.ListSolutions'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeListsolutionsModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeListsolutionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeListsolutionsModel)[k]
  >
}
