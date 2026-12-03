import { Hono } from 'hono'
import {
  putRecipeHandler,
  postRecipeHandler,
  getRecipeAutocompleteHandler,
  getRecipeAutocompleteAllHandler,
  getRecipeAutocompleteMineHandler,
  getRecipeCategoriesHandler,
  getRecipeGetActiveRecipeHandler,
  postRecipeGetSavedStepHandler,
  postRecipeGetStepNumberHandler,
  getRecipePhotosPendingHandler,
  postRecipePostStepHandler,
  putRecipeReviewRepliesReplyIdHandler,
  deleteRecipeReviewRepliesReplyIdHandler,
  getRecipeReviewReviewIdHandler,
  putRecipeReviewReviewIdHandler,
  getRecipeReviewReviewIdRepliesHandler,
  postRecipeReviewReviewIdRepliesHandler,
  postRecipeScanHandler,
  getRecipeStepsIdHandler,
  getRecipeIdHandler,
  deleteRecipeIdHandler,
  getRecipeIdZapHandler,
  postRecipeRecipeIdFeedbackHandler,
  postRecipeRecipeIdImageHandler,
  getRecipeRecipeIdImagesHandler,
  postRecipeRecipeIdNoteHandler,
  getRecipeRecipeIdNoteNoteIdHandler,
  putRecipeRecipeIdNoteNoteIdHandler,
  deleteRecipeRecipeIdNoteNoteIdHandler,
  getRecipeRecipeIdNotesHandler,
  getRecipeRecipeIdPhotosHandler,
  getRecipeRecipeIdRelatedHandler,
  getRecipeRecipeIdReviewHandler,
  postRecipeRecipeIdReviewHandler,
  getRecipeRecipeIdReviewReviewIdHandler,
  putRecipeRecipeIdReviewReviewIdHandler,
  deleteRecipeRecipeIdReviewReviewIdHandler,
  getRecipeRecipeIdReviewsHandler,
  getRecipeRecipeIdScansHandler,
} from '../routes'

export const recipeHandler = new Hono()
  .put(
    '/recipe',
    putRecipeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe',
    postRecipeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/autocomplete',
    getRecipeAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/autocomplete/all',
    getRecipeAutocompleteAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/autocomplete/mine',
    getRecipeAutocompleteMineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/categories',
    getRecipeCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/get/active/recipe',
    getRecipeGetActiveRecipeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/get/saved/step',
    postRecipeGetSavedStepHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/get/step/number',
    postRecipeGetStepNumberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/photos/pending',
    getRecipePhotosPendingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/post/step',
    postRecipePostStepHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/review/replies/:replyId',
    putRecipeReviewRepliesReplyIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recipe/review/replies/:replyId',
    deleteRecipeReviewRepliesReplyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/review/:reviewId',
    getRecipeReviewReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/review/:reviewId',
    putRecipeReviewReviewIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/review/:reviewId/replies',
    getRecipeReviewReviewIdRepliesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/review/:reviewId/replies',
    postRecipeReviewReviewIdRepliesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/scan',
    postRecipeScanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/steps/:id',
    getRecipeStepsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:id',
    getRecipeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recipe/:id',
    deleteRecipeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:id/zap',
    getRecipeIdZapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/:recipeId/feedback',
    postRecipeRecipeIdFeedbackHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/:recipeId/image',
    postRecipeRecipeIdImageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/images',
    getRecipeRecipeIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/:recipeId/note',
    postRecipeRecipeIdNoteHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/note/:noteId',
    getRecipeRecipeIdNoteNoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/:recipeId/note/:noteId',
    putRecipeRecipeIdNoteNoteIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recipe/:recipeId/note/:noteId',
    deleteRecipeRecipeIdNoteNoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/notes',
    getRecipeRecipeIdNotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/photos',
    getRecipeRecipeIdPhotosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/related',
    getRecipeRecipeIdRelatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/review',
    getRecipeRecipeIdReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/:recipeId/review',
    postRecipeRecipeIdReviewHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/review/:reviewId',
    getRecipeRecipeIdReviewReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/:recipeId/review/:reviewId',
    putRecipeRecipeIdReviewReviewIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recipe/:recipeId/review/:reviewId',
    deleteRecipeRecipeIdReviewReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/reviews',
    getRecipeRecipeIdReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/:recipeId/scans',
    getRecipeRecipeIdScansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
