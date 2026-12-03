import { t, type UnwrapSchema } from 'elysia'

export const DeletecontainerrecipeContainerrecipearnModel = {
  DeleteContainerRecipeQuery: t.Object({
    containerRecipeArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
    }),
  }),
  DeleteContainerRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeletecontainerrecipeContainerrecipearnModel = {
  [k in keyof typeof DeletecontainerrecipeContainerrecipearnModel]: UnwrapSchema<
    (typeof DeletecontainerrecipeContainerrecipearnModel)[k]
  >
}
