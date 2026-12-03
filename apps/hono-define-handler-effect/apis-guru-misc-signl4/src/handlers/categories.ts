import { Hono } from 'hono'
import {
  getCategoriesImagesHandler,
  getCategoriesTeamIdHandler,
  postCategoriesTeamIdHandler,
  getCategoriesTeamIdMetricsHandler,
  getCategoriesTeamIdCategoryIdHandler,
  putCategoriesTeamIdCategoryIdHandler,
  deleteCategoriesTeamIdCategoryIdHandler,
  getCategoriesTeamIdCategoryIdMetricsHandler,
  getCategoriesTeamIdCategoryIdSubscriptionsHandler,
  postCategoriesTeamIdCategoryIdSubscriptionsHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories/images',
    getCategoriesImagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:teamId',
    getCategoriesTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories/:teamId',
    postCategoriesTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:teamId/metrics',
    getCategoriesTeamIdMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:teamId/:categoryId',
    getCategoriesTeamIdCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/categories/:teamId/:categoryId',
    putCategoriesTeamIdCategoryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/categories/:teamId/:categoryId',
    deleteCategoriesTeamIdCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:teamId/:categoryId/metrics',
    getCategoriesTeamIdCategoryIdMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:teamId/:categoryId/subscriptions',
    getCategoriesTeamIdCategoryIdSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/categories/:teamId/:categoryId/subscriptions',
    postCategoriesTeamIdCategoryIdSubscriptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
