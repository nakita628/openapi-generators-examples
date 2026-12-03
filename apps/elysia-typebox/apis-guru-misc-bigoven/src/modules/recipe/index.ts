import { Elysia, t } from 'elysia'
import {
  API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
  API2ControllersWebAPINoteControllerNoteRequestSchema,
  API2ControllersWebAPIReviewControllerPostReplyReqSchema,
  API2ControllersWebAPIReviewControllerReviewRequestSchema,
  API2ControllersWebAPIReviewControllerReviewRequestLegacySchema,
  API2ModelsRecipesFeedbackDTOSchema,
  API2ResultSchema,
  BigOvenModelAPIImageSchema,
  BigOvenModelAPIIngredientSchema,
  BigOvenModelAPIIngredientInfoSchema,
  BigOvenModelAPINutritionInfoSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelAPIRecipeNoteSchema,
  BigOvenModelAPIRecipeNoteListSchema,
  BigOvenModelAPIReplySchema,
  BigOvenModelAPIReviewSchema,
  BigOvenModelAPIUserInfoSchema,
  BigOvenModelAPIUserInfoTinySchema,
  BigOvenModelAPI2PhotoSchema,
  BigOvenModelAPI2RecipeSchema,
  BigOvenModelAPI2RecipeInfoxSchema,
  BigOvenModelAPI2RecipeNoteSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelAPI2UserInfoTinyxSchema,
  BigOvenModelInstructionStepSchema,
  BigOvenModelRecipeCategorySchema,
  BigOvenModelRecipeInfoTinySchema,
  BigOvenResultSchema,
  SystemObjectSchema,
} from '../../components/schemas'
import { RecipeModel } from './model'

export const recipe = new Elysia()
  .model({
    API2ControllersWebAPIImagesControllerRecipePhotosResponse:
      API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
    API2ControllersWebAPINoteControllerNoteRequest:
      API2ControllersWebAPINoteControllerNoteRequestSchema,
    API2ControllersWebAPIReviewControllerPostReplyReq:
      API2ControllersWebAPIReviewControllerPostReplyReqSchema,
    API2ControllersWebAPIReviewControllerReviewRequest:
      API2ControllersWebAPIReviewControllerReviewRequestSchema,
    API2ControllersWebAPIReviewControllerReviewRequestLegacy:
      API2ControllersWebAPIReviewControllerReviewRequestLegacySchema,
    API2ModelsRecipesFeedbackDTO: API2ModelsRecipesFeedbackDTOSchema,
    API2Result: API2ResultSchema,
    BigOvenModelAPIImage: BigOvenModelAPIImageSchema,
    BigOvenModelAPIIngredient: BigOvenModelAPIIngredientSchema,
    BigOvenModelAPIIngredientInfo: BigOvenModelAPIIngredientInfoSchema,
    BigOvenModelAPINutritionInfo: BigOvenModelAPINutritionInfoSchema,
    BigOvenModelAPIRecipe: BigOvenModelAPIRecipeSchema,
    BigOvenModelAPIRecipeNote: BigOvenModelAPIRecipeNoteSchema,
    BigOvenModelAPIRecipeNoteList: BigOvenModelAPIRecipeNoteListSchema,
    BigOvenModelAPIReply: BigOvenModelAPIReplySchema,
    BigOvenModelAPIReview: BigOvenModelAPIReviewSchema,
    BigOvenModelAPIUserInfo: BigOvenModelAPIUserInfoSchema,
    BigOvenModelAPIUserInfoTiny: BigOvenModelAPIUserInfoTinySchema,
    BigOvenModelAPI2Photo: BigOvenModelAPI2PhotoSchema,
    BigOvenModelAPI2Recipe: BigOvenModelAPI2RecipeSchema,
    BigOvenModelAPI2RecipeInfox: BigOvenModelAPI2RecipeInfoxSchema,
    BigOvenModelAPI2RecipeNote: BigOvenModelAPI2RecipeNoteSchema,
    BigOvenModelAPI2RecipeSearchResult: BigOvenModelAPI2RecipeSearchResultSchema,
    BigOvenModelAPI2UserInfoTinyx: BigOvenModelAPI2UserInfoTinyxSchema,
    BigOvenModelInstructionStep: BigOvenModelInstructionStepSchema,
    BigOvenModelRecipeCategory: BigOvenModelRecipeCategorySchema,
    BigOvenModelRecipeInfoTiny: BigOvenModelRecipeInfoTinySchema,
    BigOvenResult: BigOvenResultSchema,
    SystemObject: SystemObjectSchema,
  })
  .put('/recipe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BigOvenModelAPIRecipe',
    response: { 200: 'BigOvenModelAPIRecipe' },
    detail: { tags: ['Recipe'], summary: 'Update a recipe', operationId: 'Recipe_Put' },
  })
  .post('/recipe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BigOvenModelAPIRecipe',
    response: { 200: 'BigOvenModelAPIRecipe' },
    detail: { tags: ['Recipe'], summary: 'Add a new recipe', operationId: 'Recipe_Post' },
  })
  .get('/recipe/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_AutoCompleteQuery,
    response: { 200: RecipeModel.Recipe_AutoCompleteResponse200 },
    detail: {
      tags: ['Recipe'],
      summary:
        'Given a query, return recipe titles starting with query. Query must be at least 3 chars in length.',
      operationId: 'Recipe_AutoComplete',
    },
  })
  .get('/recipe/autocomplete/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_AutoCompleteAllRecipesQuery,
    response: { 200: RecipeModel.Recipe_AutoCompleteAllRecipesResponse200 },
    detail: {
      tags: ['Recipe'],
      summary: 'Automatics the complete all recipes.',
      operationId: 'Recipe_AutoCompleteAllRecipes',
    },
  })
  .get('/recipe/autocomplete/mine', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_AutoCompleteMyRecipesQuery,
    response: { 200: RecipeModel.Recipe_AutoCompleteMyRecipesResponse200 },
    detail: {
      tags: ['Recipe'],
      summary: 'Automatics the complete my recipes.',
      operationId: 'Recipe_AutoCompleteMyRecipes',
    },
  })
  .get('/recipe/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: RecipeModel.Recipe_CategoriesResponse200 },
    detail: {
      tags: ['Recipe'],
      summary:
        'Get a list of recipe categories (the ID field can be used for include_cat in search parameters)',
      operationId: 'Recipe_Categories',
    },
  })
  .get('/recipe/get/active/recipe', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_GetActiveRecipeQuery,
    response: { 200: 'BigOvenResult' },
    detail: {
      tags: ['Recipe'],
      summary: 'Returns last active recipe for the user',
      operationId: 'Recipe_GetActiveRecipe',
    },
  })
  .post('/recipe/get/saved/step', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_GetStepQuery,
    response: { 200: RecipeModel.Recipe_GetStepResponse200 },
    detail: {
      tags: ['Recipe'],
      summary: 'Gets recipe single step as text',
      operationId: 'Recipe_GetStep',
    },
  })
  .post('/recipe/get/step/number', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_GetStepNumberQuery,
    response: { 200: 'API2Result' },
    detail: {
      tags: ['Recipe'],
      summary: 'Returns stored step number and number of steps in recipe',
      operationId: 'Recipe_GetStepNumber',
    },
  })
  .get('/recipe/photos/pending', () => { throw new Error('Not implemented') }, {
    response: { 200: 'API2ControllersWebAPIImagesControllerRecipePhotosResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Gets the pending by user.',
      operationId: 'Images_GetPendingByUser',
    },
  })
  .post('/recipe/post/step', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_GetStepsQuery,
    response: { 200: 'BigOvenResult' },
    detail: {
      tags: ['Recipe'],
      summary: 'Stores recipe step number and returns saved step data',
      operationId: 'Recipe_GetSteps',
    },
  })
  .put('/recipe/review/replies/:replyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_PutReplyParams,
    body: 'API2ControllersWebAPIReviewControllerPostReplyReq',
    response: { 200: 'BigOvenModelAPIReply' },
    detail: {
      tags: ['Review'],
      summary:
        'Update (PUT) a reply to a given review. Authenticated user must be the original one that posted the reply.',
      operationId: 'Review_PutReply',
    },
  })
  .delete('/recipe/review/replies/:replyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_DeleteReplyParams,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Review'],
      summary:
        'DELETE a reply to a given review. Authenticated user must be the one who originally posted the reply.',
      operationId: 'Review_DeleteReply',
    },
  })
  .get('/recipe/review/:reviewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.getRecipeReviewByReviewIdParams,
    response: { 200: 'BigOvenModelAPIReview' },
    detail: {
      tags: ['Review'],
      summary:
        'Get a given review by string-style ID. This will return a payload with FeaturedReply, ReplyCount.\r\n            Recommended display is to list top-level reviews with one featured reply underneath. \r\n            Currently, the FeaturedReply is the most recent one for that rating.',
      operationId: 'getRecipeReviewByReviewId',
    },
  })
  .put('/recipe/review/:reviewId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_PutParams,
    body: 'API2ControllersWebAPIReviewControllerReviewRequest',
    response: { 200: 'BigOvenModelAPIReview' },
    detail: {
      tags: ['Review'],
      summary: 'Update a given top-level review.',
      operationId: 'Review_Put',
    },
  })
  .get('/recipe/review/:reviewId/replies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_GetRepliesParams,
    query: RecipeModel.Review_GetRepliesQuery,
    response: { 200: RecipeModel.Review_GetRepliesResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Get a paged list of replies for a given review.',
      operationId: 'Review_GetReplies',
    },
  })
  .post('/recipe/review/:reviewId/replies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_PostReplyParams,
    body: 'API2ControllersWebAPIReviewControllerPostReplyReq',
    response: { 200: 'BigOvenModelAPIReply' },
    detail: {
      tags: ['Review'],
      summary:
        'POST a reply to a given review. The date will be set by server. Note that replies no longer have star ratings, only top-level reviews do.',
      operationId: 'Review_PostReply',
    },
  })
  .post('/recipe/scan', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipeModel.Recipe_ScanQuery,
    response: { 401: t.Void(), 402: t.Void(), 415: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Recipe'],
      summary:
        'POST an image as a new RecipeScan request\r\n                1)  Fetch the filename -- DONE\r\n                2)  Copy it to the pics/scan folder - ENSURE NO NAMING COLLISIONS -- DONE\r\n                3)  Create 120 thumbnail size  in pics/scan/120 -- DONE\r\n                4)  Insert the CloudTasks record\r\n                5)  Create the HIT\r\n                6)  Update the CloudTasks record with the HIT ID\r\n                7)  Email the requesing user\r\n                8)  Call out to www.bigoven.com to fetch the image and re-create the thumbnail',
      operationId: 'Recipe_Scan',
    },
  })
  .get('/recipe/steps/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Recipe_GetRecipeWithStepsParams,
    query: RecipeModel.Recipe_GetRecipeWithStepsQuery,
    response: { 200: 'BigOvenModelAPI2Recipe' },
    detail: {
      tags: ['Recipe'],
      summary:
        'Return full Recipe detail with steps. Returns 403 if the recipe is owned by someone else.',
      operationId: 'Recipe_GetRecipeWithSteps',
    },
  })
  .get('/recipe/:recipeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Recipe_GetParams,
    query: RecipeModel.Recipe_GetQuery,
    response: { 200: 'BigOvenModelAPI2Recipe' },
    detail: {
      tags: ['Recipe'],
      summary: 'Return full Recipe detail. Returns 403 if the recipe is owned by someone else.',
      operationId: 'Recipe_Get',
    },
  })
  .delete('/recipe/:recipeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Recipe_DeleteParams,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Recipe'],
      summary: 'Delete a Recipe (you must be authenticated as an owner of the recipe)',
      operationId: 'Recipe_Delete',
    },
  })
  .get('/recipe/:recipeId/zap', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Recipe_ZapRecipeParams,
    response: { 200: 'SystemObject' },
    detail: { tags: ['Recipe'], summary: 'Zaps the recipe.', operationId: 'Recipe_ZapRecipe' },
  })
  .post('/recipe/:recipeId/feedback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Recipe_FeedbackParams,
    body: 'API2ModelsRecipesFeedbackDTO',
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Recipe'],
      summary: 'Feedback on a Recipe -- for internal BigOven editors',
      operationId: 'Recipe_Feedback',
    },
  })
  .post('/recipe/:recipeId/image', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Images_UploadRecipeImageParams,
    query: RecipeModel.Images_UploadRecipeImageQuery,
    response: { 200: 'SystemObject', 400: t.Void(), 401: t.Void(), 415: t.Void() },
    detail: {
      tags: ['Images'],
      summary:
        'POST: /recipe/{recipeId}/image?lat=42&amp;lng=21&amp;caption=this%20is%20my%20caption\r\n             \r\n             Note that caption, lng and lat are all optional, but must go on the request URI as params because this endpoint\r\n             needs a multipart/mime content header and will not parse JSON in the body along with it.\r\n            \r\n             Testing with Postman (validated 11/20/2015):\r\n             1) Remove the Content-Type header; add authentication information\r\n             2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n             change the type of the input from Text to File.  Browse and choose a JPG.',
      operationId: 'Images_UploadRecipeImage',
    },
  })
  .get('/recipe/:recipeId/images', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Images_GetParams,
    response: { 200: RecipeModel.Images_GetResponse200 },
    detail: {
      tags: ['Images'],
      summary: 'Get all the images for a recipe. DEPRECATED. Please use /recipe/{recipeId}/photos.',
      operationId: 'Images_Get',
    },
  })
  .post('/recipe/:recipeId/note', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Note_PostParams,
    body: 'API2ControllersWebAPINoteControllerNoteRequest',
    response: { 200: 'BigOvenModelAPI2RecipeNote' },
    detail: {
      tags: ['Note'],
      summary: 'HTTP POST a new note into the system.',
      operationId: 'Note_Post',
    },
  })
  .get('/recipe/:recipeId/note/:noteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Note_GetParams,
    response: { 200: 'BigOvenModelAPIRecipeNote' },
    detail: {
      tags: ['Note'],
      summary:
        "Get a given note. Make sure you're passing authentication information in the header for the user who owns the note.",
      operationId: 'Note_Get',
    },
  })
  .put('/recipe/:recipeId/note/:noteId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Note_PutParams,
    body: 'API2ControllersWebAPINoteControllerNoteRequest',
    response: { 200: 'BigOvenModelAPIRecipeNote' },
    detail: {
      tags: ['Note'],
      summary: 'HTTP PUT (update) a Recipe note (RecipeNote).',
      operationId: 'Note_Put',
    },
  })
  .delete('/recipe/:recipeId/note/:noteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Note_DeleteParams,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Note'],
      summary: 'Delete a review\r\n                do a DELETE Http request of /note/{ID}',
      operationId: 'Note_Delete',
    },
  })
  .get('/recipe/:recipeId/notes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Note_GetNotesParams,
    query: RecipeModel.Note_GetNotesQuery,
    response: { 200: 'BigOvenModelAPIRecipeNoteList' },
    detail: { tags: ['Note'], summary: 'recipe/100/notes', operationId: 'Note_GetNotes' },
  })
  .get('/recipe/:recipeId/photos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Images_GetRecipePhotosParams,
    query: RecipeModel.Images_GetRecipePhotosQuery,
    response: { 200: 'API2ControllersWebAPIImagesControllerRecipePhotosResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get all the photos for a recipe',
      operationId: 'Images_GetRecipePhotos',
    },
  })
  .get('/recipe/:recipeId/related', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Recipe_RelatedParams,
    query: RecipeModel.Recipe_RelatedQuery,
    response: { 200: 'BigOvenModelAPI2RecipeSearchResult' },
    detail: {
      tags: ['Recipe'],
      summary: 'Get recipes related to the given recipeId',
      operationId: 'Recipe_Related',
    },
  })
  .get('/recipe/:recipeId/review', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.getRecipeByRecipeIdReviewParams,
    response: { 200: 'BigOvenModelAPIReview' },
    detail: {
      tags: ['Review'],
      summary:
        'Get *my* review for the recipe {recipeId}, where "me" is determined by standard authentication headers',
      operationId: 'getRecipeByRecipeIdReview',
    },
  })
  .post('/recipe/:recipeId/review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_PostParams,
    body: 'API2ControllersWebAPIReviewControllerReviewRequest',
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Review'],
      summary:
        'Add a new review. Only one review can be provided per {userId, recipeId} pair. Otherwise your review will be updated.',
      operationId: 'Review_Post',
    },
  })
  .get('/recipe/:recipeId/review/:reviewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_GetParams,
    response: { 200: 'BigOvenModelAPIReview' },
    detail: {
      tags: ['Review'],
      summary:
        'Get a given review - DEPRECATED. See recipe/review/{reviewId} for the current usage.\r\n            Beginning in January 2017, BigOven moded from an integer-based ID system to a GUID-style string-based ID system for reviews and replies.\r\n            We are also supporting more of a "Google Play" style model for Reviews and Replies. That is, there are top-level Reviews and then\r\n            an unlimited list of replies (which do not carry star ratings) underneath existing reviews. Also, a given user can only have one review \r\n            per recipe. Existing legacy endpoints will continue to work, but we strongly recommend you migrate to using the newer endpoints listed\r\n            which do NOT carry the "DEPRECATED" flag.',
      operationId: 'Review_Get',
    },
  })
  .put('/recipe/:recipeId/review/:reviewId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_PutLegacyParams,
    body: 'API2ControllersWebAPIReviewControllerReviewRequestLegacy',
    response: { 200: 'BigOvenModelAPIReview' },
    detail: {
      tags: ['Review'],
      summary:
        'HTTP PUT (update) a recipe review. DEPRECATED. Please see recipe/review/{reviewId} PUT for the new endpoint.\r\n            We are moving to a string-based primary key system, no longer integers, for reviews and replies.',
      operationId: 'Review_PutLegacy',
    },
  })
  .delete('/recipe/:recipeId/review/:reviewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_DeleteParams,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Review'],
      summary:
        'DEPRECATED! - Deletes a review by recipeId and reviewId. Please use recipe/review/{reviewId} instead.',
      operationId: 'Review_Delete',
    },
  })
  .get('/recipe/:recipeId/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Review_GetReviewsParams,
    query: RecipeModel.Review_GetReviewsQuery,
    response: { 200: RecipeModel.Review_GetReviewsResponse200 },
    detail: {
      tags: ['Review'],
      summary:
        'Get paged list of reviews for a recipe. Each review will have at most one FeaturedReply, as well as a ReplyCount.',
      operationId: 'Review_GetReviews',
    },
  })
  .get('/recipe/:recipeId/scans', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipeModel.Images_GetScanImagesParams,
    response: { 200: RecipeModel.Images_GetScanImagesResponse200 },
    detail: {
      tags: ['Images'],
      summary:
        'Gets a list of RecipeScan images for the recipe. There will be at most 3 per recipe.',
      operationId: 'Images_GetScanImages',
    },
  })
