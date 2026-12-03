import { Hono } from 'hono'
import { postListContainerRecipesHandler } from '../routes'

export const listContainerRecipesHandler = new Hono().post(
  '/ListContainerRecipes',
  postListContainerRecipesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
