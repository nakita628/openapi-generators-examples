import { Hono } from 'hono'
import {
  postRecipesNameBatchDeleteRecipeVersionHandler,
  getRecipesHandler,
  postRecipesHandler,
  deleteRecipesNameRecipeVersionRecipeVersionHandler,
  getRecipesNameHandler,
  putRecipesNameHandler,
  postRecipesNamePublishRecipeHandler,
} from '../routes'

export const recipesHandler = new Hono()
  .post(
    '/recipes/:name/batchDeleteRecipeVersion',
    postRecipesNameBatchDeleteRecipeVersionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes',
    getRecipesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes',
    postRecipesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recipes/:name/recipeVersion/:recipeVersion',
    deleteRecipesNameRecipeVersionRecipeVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:name',
    getRecipesNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipes/:name',
    putRecipesNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/:name/publishRecipe',
    postRecipesNamePublishRecipeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
