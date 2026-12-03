import { Hono } from 'hono'
import { postListImageRecipesHandler } from '../routes'

export const listImageRecipesHandler = new Hono().post(
  '/ListImageRecipes',
  postListImageRecipesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
