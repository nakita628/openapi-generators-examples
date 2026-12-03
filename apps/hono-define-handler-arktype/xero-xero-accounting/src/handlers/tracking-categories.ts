import { Hono } from 'hono'
import {
  getTrackingCategoriesHandler,
  putTrackingCategoriesHandler,
  getTrackingCategoriesTrackingCategoryIDHandler,
  postTrackingCategoriesTrackingCategoryIDHandler,
  deleteTrackingCategoriesTrackingCategoryIDHandler,
  putTrackingCategoriesTrackingCategoryIDOptionsHandler,
  postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler,
  deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler,
} from '../routes'

export const trackingCategoriesHandler = new Hono()
  .get(
    '/TrackingCategories',
    getTrackingCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/TrackingCategories',
    putTrackingCategoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/TrackingCategories/:TrackingCategoryID',
    getTrackingCategoriesTrackingCategoryIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID',
    postTrackingCategoriesTrackingCategoryIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID',
    deleteTrackingCategoriesTrackingCategoryIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/TrackingCategories/:TrackingCategoryID/Options',
    putTrackingCategoriesTrackingCategoryIDOptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
