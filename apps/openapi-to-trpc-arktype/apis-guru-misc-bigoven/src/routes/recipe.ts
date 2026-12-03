import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
  API2ResultSchema,
  BigOvenModelAPI2RecipeNoteSchema,
  BigOvenModelAPI2RecipeSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelAPIImageSchema,
  BigOvenModelAPIRecipeNoteListSchema,
  BigOvenModelAPIRecipeNoteSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelAPIReplySchema,
  BigOvenModelAPIReviewSchema,
  BigOvenModelRecipeCategorySchema,
  BigOvenModelRecipeInfoTinySchema,
  BigOvenResultSchema,
  SystemObjectSchema,
} from '../components'

const t = initTRPC.create()

export const recipeRouter = t.router({
  putRecipe: t.procedure
    .input(BigOvenModelAPIRecipeSchema)
    .output(BigOvenModelAPIRecipeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipe: t.procedure
    .input(BigOvenModelAPIRecipeSchema)
    .output(BigOvenModelAPIRecipeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocomplete: t.procedure
    .input(
      type({
        query: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocompleteAll: t.procedure
    .input(
      type({
        query: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BigOvenModelRecipeInfoTinySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocompleteMine: t.procedure
    .input(
      type({
        query: 'string',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BigOvenModelRecipeInfoTinySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeCategories: t.procedure
    .output(type(BigOvenModelRecipeCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeGetActiveRecipe: t.procedure
    .input(type({ userName: 'string' }))
    .output(BigOvenResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeGetSavedStep: t.procedure
    .input(
      type({
        userName: 'string',
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        stepId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeGetStepNumber: t.procedure
    .input(
      type({
        userName: 'string',
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(API2ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipePhotosPending: t.procedure
    .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipePostStep: t.procedure
    .input(
      type({
        userName: 'string',
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        stepId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BigOvenResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeReviewRepliesReplyId: t.procedure
    .input(
      type({
        replyId: 'string',
        'Comment?': type('string').describe(
          'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
        ),
      }),
    )
    .output(BigOvenModelAPIReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeReviewRepliesReplyId: t.procedure
    .input(type({ replyId: 'string' }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeReviewReviewId: t.procedure
    .input(type({ reviewId: 'string' }))
    .output(BigOvenModelAPIReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeReviewReviewId: t.procedure
    .input(
      type({
        reviewId: 'string',
        'ActiveMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
        ),
        'Comment?': type('string').describe('The notes'),
        'MakeAgain?': type('string').describe('"yes" or "no"'),
        'StarRating?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('1, 2, 3, 4, or 5'),
        'TotalMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
      }),
    )
    .output(BigOvenModelAPIReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeReviewReviewIdReplies: t.procedure
    .input(
      type({
        reviewId: 'string',
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BigOvenModelAPIReplySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeReviewReviewIdReplies: t.procedure
    .input(
      type({
        reviewId: 'string',
        'Comment?': type('string').describe(
          'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
        ),
      }),
    )
    .output(BigOvenModelAPIReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeScan: t.procedure
    .input(
      type({ 'test?': 'boolean', 'devicetype?': 'string', 'lat?': 'number', 'lng?': 'number' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeStepsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'prefetch?': 'boolean',
      }),
    )
    .output(BigOvenModelAPI2RecipeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'prefetch?': 'boolean',
      }),
    )
    .output(BigOvenModelAPI2RecipeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeIdZap: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdFeedback: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'feedback?': 'string',
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdImage: t.procedure
    .input(type({ recipeId: 'string', 'caption?': 'string', 'lat?': 'number', 'lng?': 'number' }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdImages: t.procedure
    .input(type({ recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(BigOvenModelAPIImageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdNote: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'CreationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the creation date.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the date.'),
        'DateDT?': type('string').describe('Gets or sets the date dt.'),
        'GUID?': type('string').describe('Gets or sets the unique identifier.'),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the identifier.',
        ),
        'Notes?': type('string').describe('Gets or sets the notes.'),
        'People?': type('string').describe('Gets or sets the people.'),
        'RecipeID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the recipe identifier.',
        ),
        'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the user identifier.',
        ),
        'Variations?': type('string').describe('Gets or sets the variations.'),
      }),
    )
    .output(BigOvenModelAPI2RecipeNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdNoteNoteId: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        noteId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BigOvenModelAPIRecipeNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeRecipeIdNoteNoteId: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        noteId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'CreationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the creation date.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the date.'),
        'DateDT?': type('string').describe('Gets or sets the date dt.'),
        'GUID?': type('string').describe('Gets or sets the unique identifier.'),
        'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the identifier.',
        ),
        'Notes?': type('string').describe('Gets or sets the notes.'),
        'People?': type('string').describe('Gets or sets the people.'),
        'RecipeID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the recipe identifier.',
        ),
        'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the user identifier.',
        ),
        'Variations?': type('string').describe('Gets or sets the variations.'),
      }),
    )
    .output(BigOvenModelAPIRecipeNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeRecipeIdNoteNoteId: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        noteId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdNotes: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BigOvenModelAPIRecipeNoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdPhotos: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdRelated: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReview: t.procedure
    .input(type({ recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BigOvenModelAPIReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdReview: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ActiveMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
        ),
        'Comment?': type('string').describe('The notes'),
        'MakeAgain?': type('string').describe('"yes" or "no"'),
        'StarRating?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('1, 2, 3, 4, or 5'),
        'TotalMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      type({
        reviewId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BigOvenModelAPIReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      type({
        reviewId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ActiveMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Comment?': 'string',
        'GUID?': 'string',
        'MakeAgain?': 'string',
        'ParentID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'StarRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'TotalMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BigOvenModelAPIReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        reviewId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReviews: t.procedure
    .input(
      type({
        recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BigOvenModelAPIReviewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdScans: t.procedure
    .input(type({ recipeId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(BigOvenModelAPIImageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
