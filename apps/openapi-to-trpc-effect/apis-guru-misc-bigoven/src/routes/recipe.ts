import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema))
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipe: t.procedure
    .input(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema))
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocompleteAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String, limit: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelRecipeInfoTinySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocompleteMine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String, limit: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelRecipeInfoTinySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelRecipeCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeGetActiveRecipe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userName: Schema.String })))
    .output(Schema.toStandardSchemaV1(BigOvenResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeGetSavedStep: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          recipeId: Schema.Number.check(Schema.isInt32()),
          stepId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeGetStepNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userName: Schema.String, recipeId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(API2ResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipePhotosPending: t.procedure
    .output(
      Schema.toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipePostStep: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          recipeId: Schema.Number.check(Schema.isInt32()),
          stepId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeReviewRepliesReplyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replyId: Schema.String,
          Comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeReviewRepliesReplyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ replyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeReviewReviewId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reviewId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeReviewReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String,
          ActiveMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
            }),
          ),
          Comment: Schema.optionalKey(Schema.String.annotate({ description: 'The notes' })),
          MakeAgain: Schema.optionalKey(Schema.String.annotate({ description: '"yes" or "no"' })),
          StarRating: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: '1, 2, 3, 4, or 5' }),
          ),
          TotalMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeReviewReviewIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String,
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPIReplySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeReviewReviewIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String,
          Comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeScan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test: Schema.optionalKey(Schema.Boolean),
          devicetype: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(Schema.Number),
          lng: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeStepsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          prefetch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          prefetch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeIdZap: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          feedback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.String,
          caption: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(Schema.Number),
          lng: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ recipeId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPIImageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          CreationDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Gets or sets the creation date.' }),
          ),
          Date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Gets or sets the date.' }),
          ),
          DateDT: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the date dt.' }),
          ),
          GUID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the unique identifier.' }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the identifier.',
            }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the notes.' }),
          ),
          People: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the people.' }),
          ),
          RecipeID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the recipe identifier.',
            }),
          ),
          UserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the user identifier.',
            }),
          ),
          Variations: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the variations.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeNoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdNoteNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          noteId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeRecipeIdNoteNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          noteId: Schema.Number.check(Schema.isInt32()),
          CreationDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Gets or sets the creation date.' }),
          ),
          Date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Gets or sets the date.' }),
          ),
          DateDT: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the date dt.' }),
          ),
          GUID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the unique identifier.' }),
          ),
          ID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the identifier.',
            }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the notes.' }),
          ),
          People: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the people.' }),
          ),
          RecipeID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the recipe identifier.',
            }),
          ),
          UserID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the user identifier.',
            }),
          ),
          Variations: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the variations.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeRecipeIdNoteNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          noteId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeNoteListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdPhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ recipeId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          ActiveMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
            }),
          ),
          Comment: Schema.optionalKey(Schema.String.annotate({ description: 'The notes' })),
          MakeAgain: Schema.optionalKey(Schema.String.annotate({ description: '"yes" or "no"' })),
          StarRating: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: '1, 2, 3, 4, or 5' }),
          ),
          TotalMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.Number.check(Schema.isInt32()),
          recipeId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.Number.check(Schema.isInt32()),
          recipeId: Schema.Number.check(Schema.isInt32()),
          ActiveMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Comment: Schema.optionalKey(Schema.String),
          GUID: Schema.optionalKey(Schema.String),
          MakeAgain: Schema.optionalKey(Schema.String),
          ParentID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          StarRating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          TotalMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          reviewId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeId: Schema.Number.check(Schema.isInt32()),
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPIReviewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdScans: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ recipeId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPIImageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
