import { Hono } from 'hono'
import { getFoodHandler, getFoodSearchHandler, postFoodSearchHandler } from '../routes'

export const foodHandler = new Hono()
  .get(
    '/food',
    getFoodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/search',
    getFoodSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/food/search',
    postFoodSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
