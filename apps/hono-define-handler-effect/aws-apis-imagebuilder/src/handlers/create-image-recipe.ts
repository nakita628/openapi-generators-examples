import { Hono } from 'hono'
import { putCreateImageRecipeHandler } from '../routes'

export const createImageRecipeHandler = new Hono().put(
  '/CreateImageRecipe',
  putCreateImageRecipeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
