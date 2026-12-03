import { Hono } from 'hono'
import {
  getTimeTrackingCategoriesTimeTrackingCategoryGidHandler,
  putTimeTrackingCategoriesTimeTrackingCategoryGidHandler,
  deleteTimeTrackingCategoriesTimeTrackingCategoryGidHandler,
  getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesHandler,
  getTimeTrackingCategoriesHandler,
  postTimeTrackingCategoriesHandler,
} from '../routes'

export const timeTrackingCategoriesHandler = new Hono()
  .get(
    '/time_tracking_categories/:time_tracking_category_gid',
    getTimeTrackingCategoriesTimeTrackingCategoryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/time_tracking_categories/:time_tracking_category_gid',
    putTimeTrackingCategoriesTimeTrackingCategoryGidHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/time_tracking_categories/:time_tracking_category_gid',
    deleteTimeTrackingCategoriesTimeTrackingCategoryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/time_tracking_categories/:time_tracking_category_gid/time_tracking_entries',
    getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/time_tracking_categories',
    getTimeTrackingCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/time_tracking_categories',
    postTimeTrackingCategoriesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
