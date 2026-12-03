import { Hono } from 'hono'
import { deleteDeleteImageRecipeImageRecipeArnHandler } from '../routes'

export const deleteImageRecipeImageRecipeArnHandler = new Hono().delete(
  '/DeleteImageRecipe#imageRecipeArn',
  deleteDeleteImageRecipeImageRecipeArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
