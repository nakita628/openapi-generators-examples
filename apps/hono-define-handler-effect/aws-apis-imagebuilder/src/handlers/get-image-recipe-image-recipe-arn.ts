import { Hono } from 'hono'
import { getGetImageRecipeImageRecipeArnHandler } from '../routes'

export const getImageRecipeImageRecipeArnHandler = new Hono().get(
  '/GetImageRecipe#imageRecipeArn',
  getGetImageRecipeImageRecipeArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
