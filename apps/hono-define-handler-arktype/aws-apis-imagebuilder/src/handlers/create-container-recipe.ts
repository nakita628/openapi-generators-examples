import { Hono } from 'hono'
import { putCreateContainerRecipeHandler } from '../routes'

export const createContainerRecipeHandler = new Hono().put(
  '/CreateContainerRecipe',
  putCreateContainerRecipeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
