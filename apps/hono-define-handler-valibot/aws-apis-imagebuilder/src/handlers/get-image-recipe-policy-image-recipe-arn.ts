import { Hono } from 'hono'
import { getGetImageRecipePolicyImageRecipeArnHandler } from '../routes'

export const getImageRecipePolicyImageRecipeArnHandler = new Hono().get(
  '/GetImageRecipePolicy#imageRecipeArn',
  getGetImageRecipePolicyImageRecipeArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
