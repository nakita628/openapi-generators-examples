import { Hono } from 'hono'
import {
  getRecipesHandler,
  getRecipesRandomHandler,
  getRecipesRavesHandler,
  getRecipesRecentviewsHandler,
  getRecipesTop25randomHandler,
  getRecipesIdHandler,
} from '../routes'

export const recipesHandler = new Hono()
  .get(
    '/recipes',
    getRecipesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/random',
    getRecipesRandomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/raves',
    getRecipesRavesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/recentviews',
    getRecipesRecentviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/top25random',
    getRecipesTop25randomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id',
    getRecipesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
