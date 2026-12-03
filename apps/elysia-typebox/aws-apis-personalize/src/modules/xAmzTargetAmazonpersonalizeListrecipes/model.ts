import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeListrecipesModel = {
  ListRecipesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListRecipesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.ListRecipes'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeListrecipesModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeListrecipesModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeListrecipesModel)[k]
  >
}
