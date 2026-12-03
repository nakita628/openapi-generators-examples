import { Hono } from 'hono'
import { getGetContainerRecipeContainerRecipeArnHandler } from '../routes'

export const getContainerRecipeContainerRecipeArnHandler = new Hono().get(
  '/GetContainerRecipe#containerRecipeArn',
  getGetContainerRecipeContainerRecipeArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
