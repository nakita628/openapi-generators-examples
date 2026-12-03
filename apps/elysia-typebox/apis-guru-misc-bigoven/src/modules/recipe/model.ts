import { t, type UnwrapSchema } from 'elysia'
import {
  BigOvenModelAPIImageSchema,
  BigOvenModelAPIReplySchema,
  BigOvenModelAPIReviewSchema,
  BigOvenModelRecipeCategorySchema,
  BigOvenModelRecipeInfoTinySchema,
} from '../../components/schemas'

export const RecipeModel = {
  Recipe_AutoCompleteQuery: t.Object({
    query: t.String(),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Recipe_AutoCompleteResponse200: t.Array(t.String()),
  Recipe_AutoCompleteAllRecipesQuery: t.Object({
    query: t.String(),
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_AutoCompleteAllRecipesResponse200: t.Array(BigOvenModelRecipeInfoTinySchema),
  Recipe_AutoCompleteMyRecipesQuery: t.Object({
    query: t.String(),
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_AutoCompleteMyRecipesResponse200: t.Array(BigOvenModelRecipeInfoTinySchema),
  Recipe_CategoriesResponse200: t.Array(BigOvenModelRecipeCategorySchema),
  Recipe_GetActiveRecipeQuery: t.Object({ userName: t.String() }),
  Recipe_GetStepQuery: t.Object({
    userName: t.String(),
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    stepId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_GetStepResponse200: t.String(),
  Recipe_GetStepNumberQuery: t.Object({
    userName: t.String(),
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_GetStepsQuery: t.Object({
    userName: t.String(),
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    stepId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Review_PutReplyParams: t.Object({ replyId: t.String() }),
  Review_DeleteReplyParams: t.Object({ replyId: t.String() }),
  getRecipeReviewByReviewIdParams: t.Object({ reviewId: t.String() }),
  Review_PutParams: t.Object({ reviewId: t.String() }),
  Review_GetRepliesParams: t.Object({ reviewId: t.String() }),
  Review_GetRepliesQuery: t.Object({
    pg: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rpp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Review_GetRepliesResponse200: t.Array(BigOvenModelAPIReplySchema),
  Review_PostReplyParams: t.Object({ reviewId: t.String() }),
  Recipe_ScanQuery: t.Object({
    test: t.Optional(t.Boolean()),
    devicetype: t.Optional(t.String()),
    lat: t.Optional(t.Number({ format: 'double' })),
    lng: t.Optional(t.Number({ format: 'double' })),
  }),
  Recipe_GetRecipeWithStepsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_GetRecipeWithStepsQuery: t.Object({ prefetch: t.Optional(t.Boolean()) }),
  Recipe_GetParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_GetQuery: t.Object({ prefetch: t.Optional(t.Boolean()) }),
  Recipe_DeleteParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_ZapRecipeParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_FeedbackParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Images_UploadRecipeImageParams: t.Object({ recipeId: t.String() }),
  Images_UploadRecipeImageQuery: t.Object({
    caption: t.Optional(t.String()),
    lat: t.Optional(t.Number({ format: 'double' })),
    lng: t.Optional(t.Number({ format: 'double' })),
  }),
  Images_GetParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Images_GetResponse200: t.Array(BigOvenModelAPIImageSchema),
  Note_PostParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Note_GetParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    noteId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Note_PutParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    noteId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Note_DeleteParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    noteId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Note_GetNotesParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Note_GetNotesQuery: t.Object({
    pg: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rpp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Images_GetRecipePhotosParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Images_GetRecipePhotosQuery: t.Object({
    pg: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rpp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Recipe_RelatedParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Recipe_RelatedQuery: t.Object({
    pg: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rpp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getRecipeByRecipeIdReviewParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Review_PostParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Review_GetParams: t.Object({
    reviewId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Review_PutLegacyParams: t.Object({
    reviewId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Review_DeleteParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reviewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Review_GetReviewsParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Review_GetReviewsQuery: t.Object({
    pg: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rpp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Review_GetReviewsResponse200: t.Array(BigOvenModelAPIReviewSchema),
  Images_GetScanImagesParams: t.Object({
    recipeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Images_GetScanImagesResponse200: t.Array(BigOvenModelAPIImageSchema),
} as const

export type RecipeModel = { [k in keyof typeof RecipeModel]: UnwrapSchema<(typeof RecipeModel)[k]> }
