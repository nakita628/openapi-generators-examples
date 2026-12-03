import { Hono } from 'hono'
import {
  getNavigationViewsHandler,
  postNavigationViewsHandler,
  deleteNavigationViewsFragmentHandler,
  patchNavigationViewsFragmentHandler,
} from '../routes'

export const navigationViewsHandler = new Hono()
  .get(
    '/navigation_views',
    getNavigationViewsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/navigation_views',
    postNavigationViewsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/navigation_views/:fragment',
    deleteNavigationViewsFragmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/navigation_views/:fragment',
    patchNavigationViewsFragmentHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
