import { t, type UnwrapSchema } from 'elysia'
import { RecipeStepSchema, RecipeVersionSchema, TagValueSchema } from '../../components/schemas'

export const RecipesModel = {
  BatchDeleteRecipeVersionParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  BatchDeleteRecipeVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteRecipeVersionBody: t.Object({
    RecipeVersions: t.Array(RecipeVersionSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
    }),
  }),
  ListRecipesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ minLength: 1, maxLength: 2000 })),
    recipeVersion: t.Optional(t.String({ minLength: 1, maxLength: 16 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRecipesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRecipeBody: t.Object({
    Description: t.Optional(
      t.String({ maxLength: 1024, description: 'A description for the recipe.' }),
    ),
    Name: t.String({
      minLength: 1,
      maxLength: 255,
      description:
        'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    }),
    Steps: t.Array(RecipeStepSchema, {
      description:
        'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'Metadata tags to apply to this recipe.',
      }),
    ),
  }),
  DeleteRecipeVersionParams: t.Object({
    name: t.String({ minLength: 1, maxLength: 255 }),
    recipeVersion: t.String({ minLength: 1, maxLength: 16 }),
  }),
  DeleteRecipeVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeRecipeParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  DescribeRecipeQuery: t.Object({
    recipeVersion: t.Optional(t.String({ minLength: 1, maxLength: 16 })),
  }),
  DescribeRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRecipeParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  UpdateRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRecipeBody: t.Object({
    Description: t.Optional(
      t.String({ maxLength: 1024, description: 'A description of the recipe.' }),
    ),
    Steps: t.Optional(
      t.Array(RecipeStepSchema, {
        description:
          'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
      }),
    ),
  }),
  PublishRecipeParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  PublishRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishRecipeBody: t.Object({
    Description: t.Optional(
      t.String({
        maxLength: 1024,
        description: 'A description of the recipe to be published, for this version of the recipe.',
      }),
    ),
  }),
} as const

export type RecipesModel = {
  [k in keyof typeof RecipesModel]: UnwrapSchema<(typeof RecipesModel)[k]>
}
