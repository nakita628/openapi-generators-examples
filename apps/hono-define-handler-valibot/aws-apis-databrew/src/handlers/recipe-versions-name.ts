import { Hono } from 'hono'
import { getRecipeVersionsNameHandler } from '../routes'

export const recipeVersionsNameHandler = new Hono().get(
  '/recipeVersions#name',
  getRecipeVersionsNameHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
