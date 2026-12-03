import { Hono } from 'hono'
import {
  getCategoriesHandler,
  getCategoriesCategoryHandler,
  getCategoriesCategoryChannelsHandler,
  getCategoriesCategoryGroupsHandler,
  getCategoriesCategoryVideosHandler,
  getCategoriesCategoryVideosVideoIdHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category',
    getCategoriesCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category/channels',
    getCategoriesCategoryChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category/groups',
    getCategoriesCategoryGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category/videos',
    getCategoriesCategoryVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/:category/videos/:video_id',
    getCategoriesCategoryVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
