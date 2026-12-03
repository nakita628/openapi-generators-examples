import { Hono } from 'hono'
import { deleteDeleteContainerRecipeContainerRecipeArnHandler } from '../routes'

export const deleteContainerRecipeContainerRecipeArnHandler = new Hono().delete(
  '/DeleteContainerRecipe#containerRecipeArn',
  deleteDeleteContainerRecipeContainerRecipeArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
