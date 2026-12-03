import { t, type UnwrapSchema } from 'elysia'

export const DeleteimagerecipeImagerecipearnModel = {
  DeleteImageRecipeQuery: t.Object({
    imageRecipeArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
    }),
  }),
  DeleteImageRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeleteimagerecipeImagerecipearnModel = {
  [k in keyof typeof DeleteimagerecipeImagerecipearnModel]: UnwrapSchema<
    (typeof DeleteimagerecipeImagerecipearnModel)[k]
  >
}
