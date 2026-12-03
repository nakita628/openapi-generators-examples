import { Hono } from 'hono'
import {
  getTrackersIndexHandler,
  postTrackersIndexHandler,
  getTrackersIdIndexHandler,
  putTrackersIdIndexHandler,
  patchTrackersIdIndexHandler,
  getTrackersIdPublicIndexHandler,
} from '../routes'

export const trackersHandler = new Hono()
  .get(
    '/trackers/',
    getTrackersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/trackers/',
    postTrackersIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trackers/:id/',
    getTrackersIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/trackers/:id/',
    putTrackersIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/trackers/:id/',
    patchTrackersIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trackers/:id/public/',
    getTrackersIdPublicIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
