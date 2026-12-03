import { Hono } from 'hono'
import {
  getTimeLocationFeaturesIndexHandler,
  postTimeLocationFeaturesIndexHandler,
  getTimeLocationFeaturesIdIndexHandler,
  putTimeLocationFeaturesIdIndexHandler,
  deleteTimeLocationFeaturesIdIndexHandler,
  patchTimeLocationFeaturesIdIndexHandler,
} from '../routes'

export const timeLocationFeaturesHandler = new Hono()
  .get(
    '/time_location_features/',
    getTimeLocationFeaturesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/time_location_features/',
    postTimeLocationFeaturesIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/time_location_features/:id/',
    getTimeLocationFeaturesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/time_location_features/:id/',
    putTimeLocationFeaturesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/time_location_features/:id/',
    deleteTimeLocationFeaturesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/time_location_features/:id/',
    patchTimeLocationFeaturesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
